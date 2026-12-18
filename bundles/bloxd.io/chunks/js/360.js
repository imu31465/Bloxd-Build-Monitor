export const id = 360;
export const ids = [360];
export const modules = {
  44519: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => pP
    });
    var Me = Ne(64),
      qe = Ne(80),
      ye = Ne(1373),
      Ye = Ne.n(ye),
      te = Ne(4456),
      le = Ne(41616),
      se = Ne(1535),
      Qe = Ne(4525),
      xe = Ne(38682),
      Re = Ne(7086),
      Le = Ne(44522),
      me = Ne(44186),
      he = Ne(1974),
      ue = Ne(1847),
      He = Ne(1874),
      Xe = Ne(44527),
      de = Ne(44173),
      Ve = Ne(738),
      Fe = Ne(141);
    const Se = 5;

    function Ze(ee, Pe) {
      return null !== Pe && ee.achName.toLowerCase() === Pe.toLowerCase()
    }
    var je = Ne(5535),
      Ke = Ne(4930),
      ze = Ne(1458),
      We = Ne(2225),
      ke = Ne(44531),
      De = Ne(1411);

    function Je(ee) {
      let {
        friends: Pe,
        achievementKey: Ne,
        companion: qe
      } = ee;
      const {
        t: ye,
        selectedLanguage: te
      } = (0, se.D)(), {
        userContext: le
      } = (0, ze.d)(), [Qe, xe] = (0, Me.useState)(null), [Re, Le] = (0, Me.useState)(null), me = (0, Me.useRef)(!0);
      (0, Me.useEffect)((() => (me.current = !0, () => {
        me.current = !1
      })), []);
      const he = function(ee, Pe, Ne) {
        const Me = (0, Fe.e)(ee.achHeld, Pe);
        if (!Me) return null;
        const qe = Me.achNamed.map((Pe => ee.achFriends[Pe]));
        null !== Me.achWith && (qe.push(ee.achFriends[Me.achWith]), qe.sort(((ee, Pe) => ee.achName.localeCompare(Pe.achName))));
        const ye = ee => Ze(ee, Ne),
          Ye = qe.some(ye),
          te = Ye ? Me.achCount - 1 : Me.achCount;
        return 0 === te ? null : {
          count: te,
          named: qe.filter((ee => !ye(ee))).slice(0, Se),
          others: Ye
        }
      }(Pe, Ne, qe);
      if (!he) return null;
      const ue = (null === Qe || void 0 === Qe ? void 0 : Qe.key) === Ne ? function(ee, Pe) {
          return ee.filter((ee => !Ze(ee, Pe)))
        }(Qe.friends, qe) : null,
        Xe = ue && ue.length > 0 ? ue : null,
        de = null !== Xe && void 0 !== Xe ? Xe : he.named,
        Ve = Xe ? 0 : he.count - he.named.length,
        je = Xe ? Xe.length : he.count;
      return (0, De.jsxs)("div", {
        className: "AchievementFriendsLine",
        children: [(0, De.jsxs)("span", {
          className: "AchievementFriendsLineCount",
          children: [(0, De.jsx)(He.b, {
            name: "user-group"
          }), ve(ye, je.toLocaleString(te.code), 1 === je, he.others)]
        }), de.length > 0 && (0, De.jsxs)("span", {
          className: Ye()("AchievementFriendsLineNames", {
            AchievementFriendsLineEveryone: null !== Xe
          }),
          children: [de.map((ee => (0, De.jsx)(pe, {
            friend: ee
          }, ee.achName))), Ve > 0 && (0, De.jsx)("button", {
            type: "button",
            className: "AchievementFriendsLineMore",
            disabled: Re === Ne,
            onClick: () => {
              if (Re === Ne) return;
              const ee = Ne;
              Le(ee), (0, ke.d)(le, ee).then((Pe => {
                me.current && Pe && Pe.length > 0 && xe({
                  key: ee,
                  friends: Pe
                })
              })).catch((ee => {
                console.error("Failed to load an achievement's friends", ee), me.current && We.g.showMessage({
                  translationKey: "achievements:friendsMoreFailed"
                })
              })).finally((() => {
                me.current && Le((Pe => Pe === ee ? null : Pe))
              }))
            },
            children: ye("achievements:friendsMore", {
              count: Ve.toLocaleString(te.code)
            })
          })]
        })]
      })
    }

    function ve(ee, Pe, Ne, Me) {
      return Me ? Ne ? ee("achievements:otherFriendsHaveOne") : ee("achievements:otherFriendsHaveMany", {
        count: Pe
      }) : Ne ? ee("achievements:friendsHaveOne") : ee("achievements:friendsHaveMany", {
        count: Pe
      })
    }

    function pe(ee) {
      let {
        friend: Pe
      } = ee;
      const Ne = (0, Me.useRef)(null);
      return (0, Me.useEffect)((() => () => {
        Ke.c.release(Ne)
      }), []), (0, De.jsx)("button", {
        ref: Ne,
        type: "button",
        className: "AchievementFriendName",
        [Ke.d]: !0,
        onClick: () => {
          const ee = (0, je.b)(Pe.achName);
          Ke.c.toggle(Ne, {
            playerSocialPreview: null !== ee && void 0 !== ee ? ee : Ae(Pe),
            isFriend: !0,
            showLocation: void 0 !== ee,
            anchor: Ne.current
          })
        },
        children: Pe.achName
      })
    }

    function Ae(ee) {
      return {
        isError: !1,
        name: ee.achName,
        urlId: ee.achUrlId,
        ranks: [],
        cosmetics: {},
        nameColour: Ve.c,
        location: {
          status: "offline"
        }
      }
    }
    var ne = Ne(38421),
      Ue = Ne(44180),
      we = Ne(44540),
      Ee = Ne(44157),
      Te = Ne(44197),
      oe = Ne(41614),
      ge = Ne(1623);

    function Ge(ee) {
      let {
        badge: Pe,
        snapshot: Ne,
        context: qe,
        shownKey: ye,
        onShowTier: te,
        onClose: le,
        nowMs: Qe
      } = ee;
      const {
        t: xe,
        selectedLanguage: Le
      } = (0, se.D)(), ue = (0, me.C)(Pe, ye), Ve = (0, me.v)(Pe, ue), Fe = null === ue.unlockedAt, Se = (0, oe.i)(xe, ue), Ze = Fe ? ue : Pe.next, je = null === Ze || null === Ze.countsIn || Ze.hidden ? null : (0, oe.g)(xe, Ze.countsIn, Ze.scope, Ze.countsInMaxPerMinute), Ke = qe.rarities.get(ue.key), ze = Fe || ue.toClaim ? (0, oe.O)(xe, Le.code, ue.xp) : null, We = (0, Ue.m)(xe, Le.code, ue, Qe), ke = (0, Me.useRef)(null), ve = (0, Me.useRef)(null), {
        after: pe
      } = (0, Re.e)(ke, "y", ue.key), Ae = (0, Me.useRef)(!0);
      return (0, Me.useEffect)((() => {
        var ee;
        null === ye || Ae.current || (null === (ee = ve.current) || void 0 === ee || ee.focus());
        Ae.current = !1
      }), [ye]), (0, De.jsxs)(ge.e, {
        level: 3,
        size: "medium",
        surface: "panel",
        ref: ke,
        className: Ye()("AchievementCabinetDetail", (0, de.d)(ue.difficulty), {
          MoreBelow: pe
        }),
        children: [(0, De.jsx)(he.R, {
          className: "AchievementCabinetDetailClose",
          ariaLabel: xe("notifications:close"),
          onClick: le,
          children: (0, De.jsx)(He.b, {
            name: "xmark"
          })
        }), (0, De.jsxs)("div", {
          ref: ve,
          className: "AchievementCabinetDetailHead",
          tabIndex: -1,
          children: [(0, De.jsx)(ne.e, {
            className: "AchievementCabinetDetailIcon",
            scope: ue.scope,
            id: ue.id,
            locked: Fe,
            hidden: ue.hidden
          }), (0, De.jsxs)("div", {
            className: "AchievementCabinetDetailHeading",
            children: [(0, De.jsx)("span", {
              className: "AchievementCabinetDetailTitle",
              children: (0, oe.H)(xe, ue)
            }), (0, De.jsxs)("span", {
              className: "AchievementCabinetDetailSub",
              children: [(0, De.jsx)("span", {
                children: (0, oe.w)(xe, ue.scope)
              }), ue.tier && (0, De.jsx)("span", {
                children: (0, oe.A)(xe, ue.tier)
              }), (0, De.jsx)(de.b, {
                difficulty: ue.difficulty
              }), null !== ze && (0, De.jsx)("span", {
                children: ze
              }), ue.toClaim && (0, De.jsx)("span", {
                className: "AchievementCabinetDetailClaimTag",
                children: xe("achievements:toClaimTag")
              }), null !== We && (0, De.jsx)("span", {
                children: We
              })]
            })]
          })]
        }), (Se || null !== je) && (0, De.jsxs)("p", {
          className: "AchievementCabinetDetailDescription",
          children: [Se, null !== je && (0, De.jsx)(Ce, {
            text: je
          })]
        }), (0, De.jsx)(re, {
          view: ue
        }), Ke && (0, De.jsx)(Te.c, {
          rarity: Ke
        }), null !== ue.companion && (0, De.jsxs)("span", {
          className: "AchievementCabinetDetailCompanion",
          children: [(0, De.jsx)(He.b, {
            name: "user-group"
          }), xe("achievements:earnedWith", {
            name: ue.companion
          })]
        }), qe.friends && (0, De.jsx)(Je, {
          friends: qe.friends,
          achievementKey: ue.key,
          companion: ue.companion
        }), (qe.claims || qe.saveShowcase) && (0, De.jsxs)("div", {
          className: Ye()("AchievementCabinetDetailActions", {
            Hidden: Fe
          }),
          children: [qe.claims && (0, De.jsx)(Xe.g, {
            badge: Pe,
            claims: qe.claims,
            className: "AchievementCabinetDetailAction",
            failedClassName: "AchievementCabinetDetailActionFailed"
          }), null !== Pe.face.unlockedAt && qe.saveShowcase && (0, De.jsx)(fe, {
            badge: Pe,
            snapshot: Ne,
            save: qe.saveShowcase
          })]
        }), Ve.length > 0 && (0, De.jsx)("ol", {
          className: "AchievementCabinetTiers",
          children: Ve.map((ee => (0, De.jsx)("li", {
            children: (0, De.jsx)(Be, {
              view: ee,
              next: ee === Pe.next,
              onPick: () => {
                te(ee.key)
              }
            })
          }, ee.key)))
        })]
      })
    }

    function re(ee) {
      let {
        view: Pe
      } = ee;
      const {
        t: Ne,
        selectedLanguage: Me
      } = (0, se.D)();
      return null !== Pe.unlockedAt ? (0, De.jsx)("span", {
        className: "AchievementCabinetDetailDate",
        children: Pe.undated ? Ne("achievements:earned") : Ne("achievements:unlockedOn", {
          date: (0, oe.d)(Me.code, Pe.unlockedAt)
        })
      }) : Pe.hidden ? (0, De.jsx)("span", {
        className: "AchievementCabinetDetailSecret",
        children: Ne("achievements:secretProgress")
      }) : Pe.progress && (0, De.jsx)(Ee.b, {
        value: Pe.progress.value,
        target: Pe.progress.target
      })
    }

    function Be(ee) {
      let {
        view: Pe,
        next: Ne,
        onPick: Me
      } = ee;
      const {
        t: qe,
        selectedLanguage: ye
      } = (0, se.D)(), te = null === Pe.unlockedAt, le = te ? (0, oe.O)(qe, ye.code, Pe.xp) : Pe.undated ? qe("achievements:earned") : (0, oe.d)(ye.code, Pe.unlockedAt);
      return (0, De.jsxs)("button", {
        type: "button",
        className: Ye()("AchievementCabinetTier", (0, de.d)(Pe.difficulty), {
          Locked: te,
          Next: Ne
        }),
        onClick: Me,
        children: [(0, De.jsx)(ne.e, {
          scope: Pe.scope,
          id: Pe.id,
          locked: te,
          hidden: Pe.hidden,
          lockBadge: !1
        }), (0, De.jsxs)("span", {
          className: "AchievementCabinetTierBody",
          children: [(0, De.jsxs)("span", {
            className: "AchievementCabinetTierTitle",
            children: [(0, De.jsx)("span", {
              children: (0, oe.H)(qe, Pe)
            }), (0, De.jsxs)("span", {
              className: "AchievementCabinetTierMeta",
              children: [(0, De.jsx)(de.b, {
                difficulty: Pe.difficulty
              }), null !== le && (0, De.jsxs)("span", {
                children: [le, Pe.toClaim && (0, De.jsxs)(De.Fragment, {
                  children: [" \xb7 ", (0, De.jsx)("span", {
                    className: "AchievementCabinetTierClaim",
                    children: qe("achievements:toClaimTag")
                  })]
                })]
              })]
            })]
          }), (0, De.jsx)("span", {
            className: "AchievementCabinetTierDescription",
            children: (0, oe.i)(qe, Pe)
          }), Ne && (0, De.jsx)(re, {
            view: Pe
          })]
        })]
      })
    }

    function Ce(ee) {
      let {
        text: Pe
      } = ee;
      return (0, De.jsx)(ue.i, {
        delayShow: 0,
        tapToggles: !0,
        edgeGap: 8,
        tooltipInner: (0, De.jsx)("div", {
          className: "CircleInfoTooltip",
          children: Pe
        }),
        children: (0, De.jsx)("button", {
          type: "button",
          className: "AchievementCabinetDetailCountsIn",
          "aria-label": Pe,
          children: (0, De.jsx)(He.b, {
            name: "circle-question"
          })
        })
      })
    }

    function fe(ee) {
      let {
        badge: Pe,
        snapshot: Ne,
        save: qe
      } = ee;
      const {
        t: ye
      } = (0, se.D)(), [Ye, te] = (0, Me.useState)(!1), Qe = (0, we.f)(), [xe, Re] = (0, Me.useState)(null), Le = ee => (0, me.d)(Pe, ee), Xe = Ne.showcase.some(Le), de = !Xe && Ne.showcase.length >= le.d;
      return (0, De.jsxs)(De.Fragment, {
        children: [(0, De.jsx)(ue.i, {
          tooltipInner: ye("achievements:showcaseFull"),
          hideTooltip: !de,
          children: (0, De.jsxs)(he.Z, {
            className: "AchievementCabinetDetailAction",
            active: Xe,
            disabled: de || Ye || Qe,
            onClick: () => {
              const ee = Pe.face.key;
              te(!0), Re(null), qe(Xe ? Ne.showcase.filter((ee => !Le(ee))) : [...Ne.showcase, ee]).catch((Pe => {
                console.warn("Couldn't save the achievement showcase", Pe), Re(ee)
              })).finally((() => {
                te(!1)
              }))
            },
            children: [(0, De.jsx)(He.b, {
              name: "star"
            }), ye(Xe ? "achievements:showcaseRemove" : "achievements:showcaseAdd")]
          })
        }), xe === Pe.face.key && (0, De.jsx)("span", {
          className: "AchievementCabinetDetailActionFailed",
          children: ye("achievements:showcaseFailed")
        })]
      })
    }
    var Ie = Ne(459);
    const ie = (0, Me.memo)((function(ee) {
      let {
        badge: Pe,
        rarities: Ne,
        picked: Me,
        onPick: qe,
        dragProps: ye,
        endsIn: te = null,
        caption: le = null
      } = ee;
      const {
        t: Qe,
        selectedLanguage: xe
      } = (0, se.D)(), {
        face: Re
      } = Pe, Le = Pe.tiers.length > 1, he = Ne.get(Re.key), ue = (0, me.m)(Pe), He = null !== ue, Xe = [(0, oe.H)(Qe, Re), ...he ? [(0, oe.u)(Qe, xe.code, he)] : [], ...He ? [Qe("achievements:toClaimTag")] : [], ...te ? [(0, oe.n)(Qe, xe.code, te)] : [], ...null !== le ? [le] : []].join(" \xb7 ");
      return (0, De.jsxs)("button", {
        ...ye,
        type: "button",
        className: Ye()("AchievementCabinetBadge", {
          Picked: Me,
          ToClaim: He
        }),
        "aria-pressed": Me,
        title: Xe,
        onClick: ee => {
          qe(Pe.key, ee.currentTarget)
        },
        children: [(0, De.jsxs)("span", {
          className: "AchievementCabinetBadgeTile",
          children: [(0, De.jsx)(ne.e, {
            scope: Re.scope,
            id: Re.id,
            locked: null === Re.unlockedAt,
            hidden: Re.hidden,
            lockBadge: !1
          }), ue && (0, De.jsx)("span", {
            className: Ye()("AchievementCabinetBadgeClaim", {
              Here: ue.here
            })
          }), te && (0, De.jsx)("span", {
            className: "AchievementCabinetBadgeEndsIn",
            children: (0, oe.D)(Qe, xe.code, te)
          }), Le && (0, De.jsx)("span", {
            className: "AchievementCabinetBadgeTiers",
            children: Pe.tiers.map((ee => (0, De.jsx)("span", {
              className: Ye()("AchievementCabinetBadgeTier", {
                Earned: null !== ee.unlockedAt,
                ToClaim: ee.toClaim
              })
            }, ee.key)))
          })]
        }), null !== le && (0, De.jsx)("span", {
          className: "AchievementCabinetBadgeCaption",
          children: le
        })]
      })
    }), Oe);

    function Oe(ee, Pe) {
      let {
        endsIn: Ne = null,
        ...Me
      } = ee, {
        endsIn: qe = null,
        ...ye
      } = Pe;
      return (0, Ie.dd)(Me, ye) && (0, Ie.dd)(Ne, qe)
    }
    var ce = Ne(44193);

    function ae(ee) {
      let {
        snapshot: Pe,
        set: Ne,
        badges: Me,
        summary: qe,
        retiresAtMs: ye,
        nowMs: te,
        rarities: le,
        picked: Qe,
        onPick: xe,
        dragProps: Re,
        sectionRef: Le
      } = ee;
      const {
        t: me,
        selectedLanguage: he
      } = (0, se.D)(), ue = he.code, Xe = (0, ce.s)(Pe, Ne.scope), de = null === ye || qe.mastered ? null : (0, Ue.d)(ye, te), Ve = me("achievements:toClaim", {
        count: qe.toClaim.toLocaleString(ue)
      });
      return (0, De.jsxs)("section", {
        ref: Le,
        className: "AchievementCabinetShelf",
        children: [(0, De.jsxs)("div", {
          className: "AchievementCabinetShelfLabel",
          children: [qe.mastered && (0, De.jsx)(He.b, {
            name: "crown"
          }), (0, De.jsx)("span", {
            children: (0, oe.w)(me, Ne.scope)
          }), Xe > 0 && (0, De.jsx)("span", {
            className: "AchievementCabinetShelfSecrets",
            children: 1 === Xe ? me("achievements:secretsEarnedOne") : me("achievements:secretsEarnedMany", {
              count: Xe.toLocaleString(ue)
            })
          }), de && (0, De.jsx)("span", {
            className: "AchievementCabinetShelfEndsIn",
            children: (0, oe.n)(me, ue, de)
          }), (0, De.jsx)("span", {
            className: Ye()("AchievementCabinetShelfCount", {
              Mastered: qe.mastered
            }),
            children: me("achievements:unlockedCount", {
              unlocked: qe.unlocked,
              total: qe.total
            })
          }), qe.toClaim > 0 && (0, De.jsx)("span", {
            className: "AchievementCabinetShelfClaim",
            title: Ve,
            "aria-label": Ve,
            children: qe.toClaim.toLocaleString(ue)
          })]
        }), (0, De.jsx)(ge.e, {
          level: 3,
          surface: "panel",
          className: "AchievementCabinetShelfItems",
          children: Me.map((ee => {
            const Pe = (0, Ue.h)(ee, te);
            return (0, De.jsx)(ie, {
              badge: ee,
              rarities: le,
              picked: ee === Qe,
              onPick: xe,
              dragProps: Re(ee),
              endsIn: null === Pe || Pe === ye ? null : (0, Ue.d)(Pe, te)
            }, ee.key)
          }))
        })]
      })
    }

    function be(ee) {
      let {
        groups: Pe,
        rarities: Ne,
        picked: Me,
        onPick: qe,
        dragProps: ye
      } = ee;
      const {
        t: Ye,
        selectedLanguage: te
      } = (0, se.D)();
      return (0, De.jsxs)("section", {
        className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
        children: [(0, De.jsx)("div", {
          className: "AchievementCabinetShelfLabel",
          children: (0, De.jsx)("span", {
            children: Ye("achievements:limitedTime")
          })
        }), Pe.map((ee => {
          var Pe;
          let {
            set: le,
            badges: se
          } = ee;
          return (0, De.jsxs)("div", {
            className: "AchievementCabinetLimitedTimeGroup",
            children: [le && (0, De.jsx)("span", {
              className: "AchievementCabinetLimitedTimeGame",
              children: (0, oe.w)(Ye, le.scope)
            }), (0, De.jsx)(ge.e, {
              level: 3,
              surface: "panel",
              className: "AchievementCabinetShelfItems",
              children: se.map((ee => {
                const Pe = (0, Ue.o)(ee.face.definition);
                return (0, De.jsx)(ie, {
                  badge: ee,
                  rarities: Ne,
                  picked: ee === Me,
                  onPick: qe,
                  dragProps: ye(ee),
                  caption: null === Pe ? null : (0, oe.f)(te.code, Pe)
                }, ee.key)
              }))
            })]
          }, null !== (Pe = null === le || void 0 === le ? void 0 : le.scope) && void 0 !== Pe ? Pe : "")
        }))]
      })
    }
    var eP = Ne(44544),
      PP = Ne(38687);

    function NP(ee) {
      let {
        tabs: Pe,
        onPick: Ne
      } = ee;
      const qe = (0, Me.useRef)(null),
        ye = Pe.map((ee => ee.value)).join(),
        {
          before: te,
          after: le
        } = (0, Re.e)(qe, "x", ye),
        se = (ee, Pe) => {
          const Ne = qe.current,
            Me = ee * Ne.clientWidth * .75,
            ye = (0, Re.c)(Ne, "x", Ne.scrollLeft + Me),
            Ye = ee < 0 ? Ne.firstElementChild : Ne.lastElementChild;
          (ee < 0 ? !ye.before : !ye.after) && Ye instanceof HTMLElement && document.activeElement === Pe && Pe.matches(":focus-visible") && Ye.focus({
            preventScroll: !0
          }), Ne.scrollBy({
            left: Me,
            behavior: "smooth"
          })
        };
      return (0, De.jsxs)("div", {
        className: "AchievementSetPickerFrame",
        children: [te && (0, De.jsx)(MP, {
          direction: -1,
          onClick: se
        }), (0, De.jsx)("div", {
          ref: qe,
          className: Ye()("AchievementSetPicker", {
            FadeBefore: te,
            FadeAfter: le
          }),
          children: Pe.map((ee => (0, De.jsxs)("button", {
            type: "button",
            className: "AchievementSetPickerChip",
            onMouseDown: he.fb,
            onClick: () => {
              Ne(ee.value)
            },
            children: [(0, De.jsx)(PP.e, {
              icon: ee.icon
            }), ee.label]
          }, ee.value)))
        }), le && (0, De.jsx)(MP, {
          direction: 1,
          onClick: se
        })]
      })
    }

    function MP(ee) {
      let {
        direction: Pe,
        onClick: Ne
      } = ee;
      const {
        t: Me
      } = (0, se.D)();
      return (0, De.jsx)("button", {
        type: "button",
        className: Ye()("AchievementSetPickerArrow", Pe < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
        "aria-label": Me(Pe < 0 ? "achievements:setsBack" : "achievements:setsMore"),
        "data-pad-ignore": !0,
        onClick: ee => {
          Ne(Pe, ee.currentTarget)
        },
        children: (0, De.jsx)(He.b, {
          name: Pe < 0 ? "caret-left" : "caret-right"
        })
      })
    }
    var qP = Ne(44549);

    function yP(ee, Pe, Ne) {
      const Me = [...ee];
      return Ne < Me.length ? [Me[Pe], Me[Ne]] = [Me[Ne], Me[Pe]] : Me.push(...Me.splice(Pe, 1)), Me
    }

    function YP(ee, Pe, Ne) {
      let Me;
      if ("shelf" === Pe.from) {
        if (null === Pe.badge.face.unlockedAt || "off" === Ne) return null;
        Me = function(ee, Pe, Ne) {
          const Me = ee.findIndex((ee => (0, me.d)(Pe, ee))),
            qe = [...ee];
          return -1 !== Me ? (qe[Me] = Pe.face.key, yP(qe, Me, Ne)) : (Ne < qe.length ? qe[Ne] = Pe.face.key : qe.push(Pe.face.key), qe)
        }(ee, Pe.badge, Ne)
      } else {
        if (Pe.index < 0 || Pe.index >= ee.length) return null;
        const {
          index: qe
        } = Pe;
        Me = "off" === Ne ? ee.filter(((ee, Pe) => Pe !== qe)) : yP(ee, qe, Ne)
      }
      return Me.length === ee.length && Me.every(((Pe, Ne) => Pe === ee[Ne])) || Me.length > le.d ? null : Me
    }
    const tP = 400,
      lP = 8,
      sP = 24,
      QP = 48,
      xP = .84,
      RP = 50,
      LP = "data-achievement-drop",
      mP = {
        phase: "idle"
      },
      hP = {
        type: "none"
      };

    function uP(ee, Pe) {
      return {
        state: ee,
        effect: Pe
      }
    }

    function HP(ee) {
      return uP(mP, "dragging" === ee.phase ? {
        type: "cancel"
      } : "pending" === ee.phase ? {
        type: "release"
      } : hP)
    }

    function XP(ee, Pe, Ne) {
      return Math.hypot(Pe - ee.startX, Ne - ee.startY) > lP
    }

    function dP(ee) {
      return String(ee)
    }
    var VP = Ne(12887);
    const FP = 600,
      SP = 150;

    function ZP(ee, Pe) {
      var Ne, Me, qe;
      return "off" === (qe = null === (Ne = document.elementFromPoint(ee, Pe)) || void 0 === Ne || null === (Me = Ne.closest(`[${LP}]`)) || void 0 === Me ? void 0 : Me.getAttribute(LP)) || "row" === qe ? qe : null !== qe && void 0 !== qe && /^\d+$/.test(qe) ? Number(qe) : null
    }

    function jP(ee) {
      const Pe = new AbortController;
      window.addEventListener("click", (Ne => {
        Ne.target instanceof Node && ee.contains(Ne.target) && (Ne.preventDefault(), Ne.stopPropagation()), Pe.abort()
      }), {
        capture: !0,
        signal: Pe.signal
      }), setTimeout((() => {
        Pe.abort()
      }), FP)
    }

    function KP(ee, Pe, Ne, Me, qe, ye, Ye) {
      let te, le = mP,
        se = 0,
        Qe = 0,
        xe = null,
        Re = {
          x: ee.clientX,
          y: ee.clientY
        },
        Le = !1,
        me = !1;
      const he = new AbortController,
        ue = ee.target instanceof Node && ee.target !== Pe ? ee.target : null;
      null === ue || void 0 === ue || ue.addEventListener("touchmove", qe, {
        passive: !1,
        signal: he.signal
      });
      const He = () => {
          if (null === xe) return null;
          const ee = (Pe = Re.x, Ne = Re.y, Me = xe.height, {
            x: Pe,
            y: Ne - sP - Me / 2
          });
          var Pe, Ne, Me;
          xe.moveTo(ee.x, ee.y);
          const qe = ZP(ee.x, ee.y);
          return me = "number" === typeof qe || "row" === qe, "row" === qe ? null : qe
        },
        Xe = (ee, Pe) => {
          Re = {
            x: ee,
            y: Pe
          }, ye().over(Ne, He())
        },
        de = ee => {
          const Pe = ee - Qe;
          if (Qe = ee, se = requestAnimationFrame(de), null === Me || !Le || me) return;
          const Ne = Me.getBoundingClientRect(),
            qe = Me.scrollTop;
          Me.scrollTop += function(ee, Pe, Ne, Me) {
            const qe = Math.min(QP, (Ne - Pe) / 3);
            if (qe <= 0) return 0;
            const ye = ee < Pe + qe ? -(Pe + qe - ee) : ee > Ne - qe ? ee - (Ne - qe) : 0;
            if (0 === ye) return 0;
            const Ye = Math.ceil(xP * Math.min(Me, RP) * Math.min(1, Math.abs(ye) / qe));
            return Math.sign(ye) * Ye
          }(Re.y, Ne.top, Ne.bottom, Pe), Me.scrollTop !== qe && Xe(Re.x, Re.y)
        },
        Ve = ee => {
          var Ne;
          clearTimeout(te), cancelAnimationFrame(se), he.abort(), null === (Ne = xe) || void 0 === Ne || Ne.remove(), xe = null, ee && jP(Pe), Ye()
        },
        Fe = ee => {
          switch (ee.type) {
            case "none":
              return;
            case "wait":
              return void(te = setTimeout((() => {
                Se({
                  type: "hold"
                })
              }), tP));
            case "release":
              return void Ve(!1);
            case "pickUp":
              return VP.e.play("badgePickedUp"), xe = function(ee) {
                var Pe, Ne;
                const Me = null !== (Pe = ee.querySelector(".AchievementIcon")) && void 0 !== Pe ? Pe : ee,
                  qe = document.createElement("div");
                qe.className = "AchievementShowcaseTouchDragBadge", qe.style.fontSize = getComputedStyle(ee).fontSize, qe.append(Me.cloneNode(!0)), (null !== (Ne = ee.closest(".AchievementCabinetView")) && void 0 !== Ne ? Ne : document.body).append(qe);
                const ye = qe.getBoundingClientRect();
                return {
                  height: ye.height,
                  moveTo: (ee, Pe) => {
                    qe.style.transform = `translate(${ee-ye.left-ye.width/2}px, ${Pe-ye.top-ye.height/2}px)`
                  },
                  remove: () => {
                    qe.remove()
                  }
                }
              }(Pe), ye().pickUp(Ne), Xe(ee.x, ee.y), void(se = requestAnimationFrame((ee => {
                Qe = ee, de(ee)
              })));
            case "drag":
              return Le = ee.moved, void Xe(ee.x, ee.y);
            case "drop": {
              Re = {
                x: ee.x,
                y: ee.y
              };
              const Pe = He();
              return Ve(!0), void ye().drop(Ne, Pe)
            }
            case "cancel":
              return Ve(!0), void ye().cancel();
            case "tap":
              return Ve(!1), ye().cancel(), Pe.click(), void jP(Pe)
          }
        },
        Se = ee => {
          const Pe = function(ee, Pe) {
            switch (Pe.type) {
              case "press": {
                if ("idle" !== ee.phase) return uP(ee, hP);
                const {
                  pointerId: Ne,
                  x: Me,
                  y: qe
                } = Pe;
                return uP({
                  phase: "pending",
                  pointerId: Ne,
                  startX: Me,
                  startY: qe,
                  x: Me,
                  y: qe
                }, {
                  type: "wait"
                })
              }
              case "pointerDown":
                return "idle" === ee.phase || Pe.pointerId === ee.pointerId ? uP(ee, hP) : HP(ee);
              case "move": {
                if ("idle" === ee.phase || Pe.pointerId !== ee.pointerId) return uP(ee, hP);
                const {
                  x: Ne,
                  y: Me
                } = Pe;
                if ("pending" === ee.phase) return XP(ee, Ne, Me) ? HP(ee) : uP({
                  ...ee,
                  x: Ne,
                  y: Me
                }, hP);
                const qe = ee.moved || XP(ee, Ne, Me);
                return uP({
                  ...ee,
                  moved: qe
                }, {
                  type: "drag",
                  x: Ne,
                  y: Me,
                  moved: qe
                })
              }
              case "hold":
                return "pending" !== ee.phase ? uP(ee, hP) : uP({
                  phase: "dragging",
                  pointerId: ee.pointerId,
                  startX: ee.startX,
                  startY: ee.startY,
                  moved: !1
                }, {
                  type: "pickUp",
                  x: ee.x,
                  y: ee.y
                });
              case "up":
                return "idle" === ee.phase || Pe.pointerId !== ee.pointerId ? uP(ee, hP) : "pending" === ee.phase ? uP(mP, {
                  type: "release"
                }) : uP(mP, ee.moved || XP(ee, Pe.x, Pe.y) ? {
                  type: "drop",
                  x: Pe.x,
                  y: Pe.y
                } : {
                  type: "tap"
                });
              case "cancel":
                return "idle" === ee.phase || void 0 !== Pe.pointerId && Pe.pointerId !== ee.pointerId ? uP(ee, hP) : HP(ee)
            }
          }(le, ee);
          le = Pe.state, Fe(Pe.effect)
        },
        {
          signal: Ze
        } = he;
      return window.addEventListener("pointerdown", (ee => {
        Se({
          type: "pointerDown",
          pointerId: ee.pointerId
        })
      }), {
        capture: !0,
        signal: Ze
      }), window.addEventListener("pointermove", (ee => {
        Se({
          type: "move",
          pointerId: ee.pointerId,
          x: ee.clientX,
          y: ee.clientY
        })
      }), {
        signal: Ze
      }), window.addEventListener("pointerup", (ee => {
        Se({
          type: "up",
          pointerId: ee.pointerId,
          x: ee.clientX,
          y: ee.clientY
        })
      }), {
        signal: Ze
      }), window.addEventListener("pointercancel", (ee => {
        Se({
          type: "cancel",
          pointerId: ee.pointerId
        })
      }), {
        signal: Ze
      }), window.addEventListener("contextmenu", (ee => {
        ee.preventDefault()
      }), {
        capture: !0,
        signal: Ze
      }), window.addEventListener("visibilitychange", (() => {
        document.hidden && Se({
          type: "cancel"
        })
      }), {
        signal: Ze
      }), window.addEventListener("blur", (() => {
        Se({
          type: "cancel"
        })
      }), {
        signal: Ze
      }), Se({
        type: "press",
        pointerId: ee.pointerId,
        x: ee.clientX,
        y: ee.clientY
      }), {
        dispatch: Se,
        dragging: () => "dragging" === le.phase
      }
    }

    function zP(ee, Pe, Ne) {
      const [qe, ye] = (0, Me.useState)(null), [Ye, te] = (0, Me.useState)(null), [le, se] = (0, Me.useState)((() => window.matchMedia("(pointer: fine)").matches)), Qe = (0, Me.useRef)(void 0), xe = (0, Me.useCallback)((() => {
        clearTimeout(Qe.current), ye(null), te(null)
      }), []), Re = function(ee, Pe) {
        const Ne = (0, Me.useRef)(Pe);
        Ne.current = Pe;
        const qe = (0, Me.useRef)(null),
          ye = (0, Me.useCallback)((() => {
            var ee;
            null === (ee = qe.current) || void 0 === ee || ee.dispatch({
              type: "cancel"
            })
          }), []);
        (0, Me.useEffect)((() => ye), [ye]);
        const Ye = (0, Me.useRef)({
          swiped: !1,
          lastScrollAt: -1 / 0
        });
        (0, Me.useEffect)((() => {
          const Pe = ee.current;
          if (null === Pe) return;
          const Ne = new AbortController,
            {
              signal: Me
            } = Ne;
          return Pe.addEventListener("scroll", (() => {
            Ye.current.lastScrollAt = performance.now()
          }), {
            passive: !0,
            signal: Me
          }), Pe.addEventListener("pointercancel", (() => {
            Ye.current.swiped = !0
          }), {
            signal: Me
          }), window.addEventListener("pointerup", (() => {
            Ye.current.swiped = !1
          }), {
            signal: Me
          }), () => {
            Ne.abort()
          }
        }), [ee]);
        const te = (0, Me.useCallback)((ee => {
            var Pe;
            null !== (Pe = qe.current) && void 0 !== Pe && Pe.dragging() && ee.cancelable && ee.preventDefault()
          }), []),
          le = (0, Me.useCallback)((ee => {
            null === ee || void 0 === ee || ee.addEventListener("touchmove", te, {
              passive: !1
            })
          }), [te]);
        return {
          press: (0, Me.useCallback)(((Pe, Me, ye) => {
            if (!Pe.isPrimary || null !== qe.current) return;
            if (Ye.current.swiped && performance.now() - Ye.current.lastScrollAt < SP) return;
            const le = KP(Pe, Me, ye, ee.current, te, (() => Ne.current), (() => {
              qe.current === le && (qe.current = null)
            }));
            qe.current = le
          }), [ee, te]),
          cancel: ye,
          scrollBlocker: le
        }
      }(Ne, {
        pickUp: ye,
        over: (Pe, Ne) => {
          te(null !== Ne && null !== YP(ee, Pe, Ne) ? Ne : null)
        },
        drop: (Ne, Me) => {
          const qe = null === Me ? null : YP(ee, Ne, Me);
          xe(), null !== qe && (null === Pe || void 0 === Pe || Pe(qe))
        },
        cancel: xe
      }), Le = ee.join("\n"), {
        cancel: me
      } = Re;
      (0, Me.useEffect)((() => {
        me(), clearTimeout(Qe.current), ye(null), te(null)
      }), [Le, me]);
      const he = Pe => null === qe ? null : YP(ee, qe, Pe),
        ue = ee => ({
          [LP]: dP(ee),
          onDragOver: Pe => {
            Pe.currentTarget.contains(Pe.target) && (Pe.stopPropagation(), null !== he(ee) ? (Pe.preventDefault(), Pe.dataTransfer.dropEffect = "move", te(ee)) : te(null))
          },
          onDragLeave: Pe => {
            (function(ee) {
              const {
                relatedTarget: Pe,
                currentTarget: Ne,
                clientX: Me,
                clientY: qe
              } = ee;
              if (Pe instanceof Node) return !Ne.contains(Pe);
              const ye = Ne.getBoundingClientRect();
              return Me < ye.left || Me >= ye.right || qe < ye.top || qe >= ye.bottom
            })(Pe) && te((Pe => Pe === ee ? null : Pe))
          },
          onDrop: Ne => {
            Ne.preventDefault(), Ne.stopPropagation();
            const Me = he(ee);
            xe(), null !== Me && (null === Pe || void 0 === Pe || Pe(Me))
          }
        }),
        {
          press: He,
          scrollBlocker: Xe
        } = Re,
        de = (0, Me.useCallback)((ee => ({
          ref: Xe,
          draggable: le,
          onPointerDown: Pe => {
            se("mouse" === Pe.pointerType), "mouse" !== Pe.pointerType && He(Pe.nativeEvent, Pe.currentTarget, ee)
          },
          onDragStart: Pe => {
            ! function(ee) {
              ee.dataTransfer.effectAllowed = "move", ee.dataTransfer.setData("text/plain", "")
            }(Pe), clearTimeout(Qe.current), Qe.current = setTimeout((() => {
              ye(ee)
            }))
          },
          onDragEnd: xe
        })), [Xe, le, He, xe]),
        Ve = (0, Me.useMemo)((() => {
          const ee = new WeakMap;
          return Pe => {
            let Ne = ee.get(Pe);
            return void 0 === Ne && (Ne = de({
              from: "shelf",
              badge: Pe
            }), ee.set(Pe, Ne)), Ne
          }
        }), [de]);
      return {
        shelfBadge: ee => null !== Pe && null !== ee.face.unlockedAt ? Ve(ee) : void 0,
        slot: (ee, Ne) => ({
          props: null === Pe ? {} : {
            ...Ne ? de({
              from: "showcase",
              index: ee
            }) : {},
            ...ue(ee)
          },
          dragged: "showcase" === (null === qe || void 0 === qe ? void 0 : qe.from) && qe.index === ee,
          target: null !== he(ee),
          over: Ye === ee
        }),
        row: () => null === Pe ? {} : {
          [LP]: dP("row"),
          onDragOver: ee => {
            ee.stopPropagation(), te(null)
          },
          onDrop: ee => {
            ee.stopPropagation()
          }
        },
        off: () => null === Pe ? {} : ue("off")
      }
    }
    const WP = "(max-width: 600px), (orientation: portrait) and (max-width: 700px)",
      kP = .6,
      DP = 120,
      JP = "creatorGames";

    function vP(ee, Pe) {
      return Pe.offsetHeight + (parseFloat(getComputedStyle(ee).rowGap) || 0)
    }

    function pP(ee) {
      let {
        snapshot: Pe,
        context: Ne,
        openOnKey: ye = null,
        tabsInMenuBar: he
      } = ee;
      const {
        t: ue
      } = (0, se.D)(), [He, Xe] = (0, Me.useState)(null), de = (0, Me.useRef)(null), Ve = (0, Me.useRef)(null), Fe = (0, Me.useRef)(null), Se = (0, Me.useRef)(null), Ze = (0, Me.useRef)(null), je = (0, Me.useRef)(null), Ke = (0, Ue.r)(Pe.shown.sets), ze = (0, Me.useMemo)((() => (0, me.q)(Pe, Ke)), [Pe, Ke]), We = ze.map((ee => ee.scope)).join(), ke = void 0 === Pe.otherPlayer || null !== Ne.saveShowcase, Je = function(ee, Pe) {
        const [Ne, qe] = (0, Me.useState)(null), ye = Pe && !1 !== Ne, {
          cabinet: Ye,
          column: te,
          showcase: le,
          shelves: se
        } = ee;
        (0, Me.useLayoutEffect)((() => {
          const ee = Ye.current,
            Pe = te.current,
            Ne = le.current;
          if (null === ee || null === Pe || null === Ne) return;
          const Me = () => {
            const Me = window.matchMedia(WP).matches ? ee.clientHeight * kP : 0;
            qe(Pe.clientHeight - Me - vP(Pe, Ne) >= DP)
          };
          Me();
          const ye = new ResizeObserver(Me);
          return ye.observe(Pe), ye.observe(Ne), () => {
            ye.disconnect()
          }
        }), [Ye, te, le, ye]);
        const Qe = (0, Me.useRef)(null);
        return (0, Me.useLayoutEffect)((() => {
          if (null === Ne) return;
          const ee = Qe.current;
          if (Qe.current = ye, !1 !== ee || !ye) return;
          const Pe = te.current,
            Me = le.current,
            qe = se.current,
            Ye = null === qe || void 0 === qe ? void 0 : qe.querySelector(".AchievementCabinetBadge.Picked");
          if (Pe && Me && qe && Ye) {
            const ee = Ye.getBoundingClientRect(),
              Ne = qe.getBoundingClientRect().top - ee.top;
            Ne > 0 && Ne < vP(Pe, Me) + ee.height && (qe.scrollTop -= Ne)
          }
        }), [te, le, se, ye, Ne]), ye
      }({
        cabinet: Ze,
        column: Fe,
        showcase: Se,
        shelves: de
      }, ke && Pe.showcase.length > 0), ve = (0, Me.useMemo)((() => (0, Ue.j)(Pe, Ke)), [Pe, Ke]), {
        after: pe
      } = (0, Re.e)(de, "y", `${We}|${Je}|${ve.length>0}`), {
        saveShowcase: Ae
      } = Ne, Ee = (0, we.f)(), Te = zP(Pe.showcase, Ae && !Ee ? ee => {
        Ae(ee).catch((ee => {
          console.warn("Couldn't save the achievement showcase", ee)
        }))
      } : null, de), ge = (0, Me.useMemo)((() => ze.map((ee => ({
        set: ee,
        badges: (0, me.y)(Pe, ee, Ke),
        summary: (0, ce.z)(Pe, ee, Ke),
        retiresAtMs: (0, Ue.q)(ee)
      })))), [Pe, ze, Ke]), re = (0, Me.useMemo)((() => [...ge, ...ve].flatMap((ee => ee.badges))), [ge, ve]), [Be] = (0, Me.useState)((() => null !== ye && (0, me.i)(re, ye) ? ye : null)), [Ce, fe] = (0, Me.useState)((() => {
        const ee = null === Be ? null : (0, me.i)(re, Be);
        return null === Be || null === ee || ee.face.key === Be ? null : {
          badgeKey: ee.key,
          tierKey: Be
        }
      })), [Ie, ie] = (0, Me.useState)(null !== Be), [Oe, PP] = (0, Me.useState)((() => ({
        withRecord: Pe.hasRecord,
        key: null !== Be && void 0 !== Be ? Be : (0, me.u)(Pe, ge[0].badges)
      })));
      !Oe.withRecord && Pe.hasRecord && PP({
        withRecord: !0,
        key: null !== Be && void 0 !== Be ? Be : (0, me.u)(Pe, ge[0].badges)
      }), (0, Me.useEffect)((() => {
        if (null === Be) return;
        const ee = requestAnimationFrame((() => {
          var ee;
          const Pe = null === (ee = de.current) || void 0 === ee ? void 0 : ee.querySelector(".AchievementCabinetBadge.Picked");
          null === Pe || void 0 === Pe || Pe.scrollIntoView({
            block: window.matchMedia(WP).matches ? "start" : "nearest"
          })
        }));
        return () => {
          cancelAnimationFrame(ee)
        }
      }), []);
      const MP = null !== He && void 0 !== He ? He : Oe.key,
        yP = null === MP ? null : (0, me.i)(re, MP),
        YP = (0, Me.useCallback)(((ee, Pe) => {
          Xe(ee), fe(null), ie(!0), null !== Pe && window.matchMedia(WP).matches && requestAnimationFrame((() => {
            var ee;
            !0 === (null === (ee = (0, Qe.p)()) || void 0 === ee ? void 0 : ee.badgePickScrollsOnlyUnderSheet) ? function(ee, Pe) {
              const Ne = null === Pe || void 0 === Pe ? void 0 : Pe.querySelector(".AchievementCabinetDetail");
              if (!Pe || !Ne) return void console.warn("Achievement cabinet: no sheet to lift the picked badge clear of");
              const Me = Pe.getBoundingClientRect().bottom - Ne.offsetHeight,
                qe = ee.getBoundingClientRect().bottom + 8 - Me;
              var ye;
              qe > 0 && (null === (ye = ee.closest(".AchievementCabinetShelves")) || void 0 === ye || ye.scrollBy({
                top: qe,
                behavior: "smooth"
              }))
            }(Pe, Ze.current) : Pe.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }))
        }), []),
        tP = ge.map((ee => {
          let {
            set: Pe,
            summary: Ne
          } = ee;
          return {
            value: Pe.scope,
            icon: Ne.mastered ? "crown" : Pe.scope === te.ob ? "user" : "gamepad",
            label: (0, oe.w)(ue, Pe.scope)
          }
        }));
      (0, qP.f)(Pe).length > 0 && tP.push({
        value: JP,
        icon: "hammer",
        label: ue("achievements:creatorGames")
      });
      const lP = (0, Le.b)({
          pages: tP.map((ee => ee.value)),
          bodyRef: de,
          innerRef: Ve,
          tabsRef: je,
          mountedCount: tP.length,
          lastMounted: null
        }),
        sP = ee => {
          if (ee !== JP) {
            var Pe, Ne;
            const Me = ge.find((Pe => Pe.set.scope === ee)).badges,
              qe = null !== (Pe = (0, me.r)(Me)) && void 0 !== Pe ? Pe : null === (Ne = Me[0]) || void 0 === Ne ? void 0 : Ne.key;
            qe && (Xe(qe), fe(null))
          }(0, qe.flushSync)((() => {
            ie(!1)
          })), lP.jumpTo(ee)
        },
        QP = ke && (0, De.jsxs)("div", {
          ...Te.row(),
          ref: Se,
          className: "AchievementCabinetShowcase",
          children: [Array.from({
            length: le.d
          }, ((ee, Ne) => {
            const Me = Ne < Pe.showcase.length ? (0, ce.g)(Pe, Pe.showcase[Ne]) : null,
              qe = Te.slot(Ne, null !== Me),
              ye = {
                ...qe.props,
                className: Ye()("AchievementCabinetShowcaseSlot", {
                  Dragged: qe.dragged,
                  DropTarget: qe.target,
                  DropOver: qe.over
                })
              };
            return Me ? (0, De.jsx)("button", {
              ...ye,
              type: "button",
              onClick: ee => {
                YP(Me.key, Je ? null : ee.currentTarget)
              },
              children: (0, De.jsx)(ne.e, {
                scope: Me.scope,
                id: Me.id,
                locked: !1
              })
            }, Ne) : (0, De.jsx)("span", {
              ...ye
            }, Ne)
          })), (0, De.jsx)("span", {
            className: "AchievementCabinetShowcaseLabel",
            children: ue("achievements:showcaseLabel")
          })]
        });
      return (0, De.jsxs)("div", {
        ref: Ze,
        className: Ye()("AchievementCabinetView", {
          SheetOpen: Ie && null !== yP
        }),
        children: [!he && (0, De.jsx)(NP, {
          tabs: tP,
          onPick: sP
        }), (0, De.jsxs)("div", {
          className: "AchievementCabinetPanes",
          children: [(0, De.jsxs)("div", {
            ...Te.off(),
            ref: Fe,
            className: "AchievementCabinetShelvesColumn",
            children: [Je && QP, (0, De.jsx)("div", {
              ...lP.scrollerProps,
              ref: de,
              className: Ye()("AchievementCabinetShelves", {
                MoreBelow: pe
              }),
              children: (0, De.jsxs)("div", {
                ref: Ve,
                className: "AchievementCabinetShelvesInner",
                children: [he && (0, De.jsx)(xe.d, {
                  tabs: tP,
                  value: lP.lit,
                  ariaLabel: ue("achievements:tab"),
                  reselectable: !0,
                  onChange: sP,
                  rowRef: je
                }), !Je && QP, ge.map((ee => {
                  let {
                    set: Me,
                    badges: qe,
                    summary: ye,
                    retiresAtMs: Ye
                  } = ee;
                  return (0, De.jsx)(ae, {
                    snapshot: Pe,
                    set: Me,
                    badges: qe,
                    summary: ye,
                    retiresAtMs: Ye,
                    nowMs: Ke,
                    rarities: Ne.rarities,
                    picked: yP,
                    onPick: YP,
                    dragProps: Te.shelfBadge,
                    sectionRef: lP.sectionRef(Me.scope)
                  }, Me.scope)
                })), ve.length > 0 && (0, De.jsx)(be, {
                  groups: ve,
                  rarities: Ne.rarities,
                  picked: yP,
                  onPick: YP,
                  dragProps: Te.shelfBadge
                }), (0, De.jsx)("div", {
                  ref: lP.sectionRef(JP),
                  children: (0, De.jsx)(eP.c, {
                    snapshot: Pe
                  })
                }), (0, De.jsx)("div", {
                  className: "AchievementCabinetSheetSpace"
                })]
              })
            })]
          }), yP && (0, De.jsx)(Ge, {
            badge: yP,
            snapshot: Pe,
            context: Ne,
            shownKey: (null === Ce || void 0 === Ce ? void 0 : Ce.badgeKey) === yP.key ? Ce.tierKey : null,
            onShowTier: ee => {
              fe({
                badgeKey: yP.key,
                tierKey: ee
              })
            },
            onClose: () => {
              ie(!1)
            },
            nowMs: Ke
          }, yP.key)]
        })]
      })
    }
  },
  44527: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => xe,
      g: () => Qe,
      i: () => se
    });
    var Me = Ne(64),
      qe = Ne(1535),
      ye = Ne(1974),
      Ye = Ne(44186),
      te = Ne(41614),
      le = Ne(1411);

    function se(ee) {
      const [Pe, Ne] = (0, Me.useState)(null), [qe, ye] = (0, Me.useState)(null);
      return {
        claiming: Pe === ee,
        failed: qe === ee,
        send: Pe => {
          Ne(ee), ye(null), Pe().catch((Pe => {
            console.warn("Couldn't claim achievements", Pe), ye(ee)
          })).finally((() => {
            Ne((Pe => Pe === ee ? null : Pe))
          }))
        }
      }
    }

    function Qe(ee) {
      let {
        badge: Pe,
        claims: Ne,
        className: Me,
        failedClassName: Qe
      } = ee;
      const {
        t: xe,
        selectedLanguage: Re
      } = (0, qe.D)(), Le = se(Pe.key), me = (0, Ye.m)(Pe);
      return me ? me.here ? (0, le.jsxs)(le.Fragment, {
        children: [(0, le.jsx)(ye.m, {
          className: Me,
          disabled: Le.claiming,
          onClick: () => {
            Le.send((() => Ne.claim(me.keys)))
          },
          children: [xe("achievements:claim"), ...(0, te.K)(xe, Re.code, me.xp, me.rewards)].join(" \xb7 ")
        }), Le.failed && (0, le.jsx)("span", {
          className: Qe,
          children: xe("achievements:claimFailed")
        })]
      }) : (0, le.jsx)(ye.m, {
        className: Me,
        disabled: !0,
        children: xe("achievements:claimIn", {
          game: (0, te.w)(xe, Pe.face.scope)
        })
      }) : null
    }

    function xe(ee) {
      let {
        snapshot: Pe,
        claims: Ne,
        className: Me,
        failedClassName: Ye
      } = ee;
      const {
        t: te,
        selectedLanguage: Qe
      } = (0, qe.D)(), xe = se("all"), Re = Pe.claimable.length;
      return 0 === Re ? null : (0, le.jsxs)(le.Fragment, {
        children: [(0, le.jsx)(ye.m, {
          className: Me,
          disabled: xe.claiming,
          analyticsClick: {
            id: "achievements.claim_all",
            value: String(Re)
          },
          onClick: () => {
            xe.send(Ne.claimAll)
          },
          children: te("achievements:claimAll", {
            count: Re.toLocaleString(Qe.code)
          })
        }), xe.failed && (0, le.jsx)("span", {
          className: Ye,
          children: te("achievements:claimFailed")
        })]
      })
    }
  },
  44544: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => he,
      d: () => Le
    });
    Ne(44164);
    var Me = Ne(64),
      qe = Ne(1373),
      ye = Ne.n(qe),
      Ye = Ne(1535),
      te = Ne(1623),
      le = Ne(38421),
      se = Ne(44157),
      Qe = Ne(41614),
      xe = Ne(44549),
      Re = Ne(1411);

    function Le() {
      const {
        t: ee
      } = (0, Ye.D)();
      return (0, Re.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: ee("achievements:unverifiedHint"),
        children: ee("achievements:unverified")
      })
    }

    function me(ee) {
      let {
        snapshot: Pe
      } = ee;
      const {
        t: Ne,
        selectedLanguage: Me
      } = (0, Ye.D)(), qe = Me.code, te = (0, xe.f)(Pe);
      return (0, Re.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, Re.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === te.length ? Ne("achievements:creatorGamesEmpty") : Ne((0, Qe.S)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
        }), te.map((ee => (0, Re.jsxs)("section", {
          className: ye()("AchievementCreatorGame", {
            Current: ee.current
          }),
          children: [(0, Re.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, Re.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: ee.name
            }), (0, Re.jsx)(Le, {}), (0, Re.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === ee.total ? Ne("achievements:creatorUnlockedCount", {
                count: ee.unlocked.toLocaleString(qe)
              }) : Ne("achievements:unlockedCount", {
                unlocked: ee.unlocked.toLocaleString(qe),
                total: ee.total.toLocaleString(qe)
              })
            })]
          }), ee.achievements.map((ee => (0, Re.jsx)(ue, {
            view: ee
          }, ee.key)))]
        }, ee.scope)))]
      })
    }
    const he = (0, Me.memo)((function(ee) {
      let {
        snapshot: Pe
      } = ee;
      const {
        t: Ne
      } = (0, Ye.D)();
      return 0 === (0, xe.f)(Pe).length ? null : (0, Re.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, Re.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: Ne("achievements:creatorGames")
        }), (0, Re.jsx)(me, {
          snapshot: Pe
        })]
      })
    }));

    function ue(ee) {
      let {
        view: Pe
      } = ee;
      const {
        t: Ne,
        selectedLanguage: Me
      } = (0, Ye.D)(), qe = null === Pe.unlockedAt;
      return (0, Re.jsxs)(te.e, {
        level: 2,
        surface: qe ? "panel" : "card",
        className: ye()("AchievementRow", {
          Locked: qe
        }),
        children: [(0, Re.jsx)(le.e, {
          className: "AchievementRowIcon",
          scope: Pe.scope,
          id: Pe.id,
          locked: qe
        }), (0, Re.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, Re.jsx)("span", {
            className: "AchievementRowTitle",
            children: Pe.title
          }), (0, Re.jsx)("span", {
            className: "AchievementRowDescription",
            children: Pe.description
          }), (0, Re.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [Pe.progress && (0, Re.jsx)(se.b, {
              value: Pe.progress.value,
              target: Pe.progress.target
            }), null !== Pe.unlockedAt && (0, Re.jsx)("span", {
              children: Ne("achievements:unlockedOn", {
                date: (0, Qe.d)(Me.code, Pe.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  44554: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Qe
    });
    var Me = Ne(1373),
      qe = Ne.n(Me),
      ye = Ne(41202),
      Ye = Ne(1535),
      te = Ne(1874),
      le = Ne(41614),
      se = Ne(1411);

    function Qe(ee) {
      let {
        level: Pe,
        totalXp: Ne,
        wide: Me = !1
      } = ee;
      const {
        t: Qe,
        selectedLanguage: xe
      } = (0, Ye.D)();
      if (!ye.d) return null;
      const Re = xe.code,
        Le = (0, le.Q)(Qe, Re, Pe);
      let me;
      return Me ? me = Le : void 0 !== Ne && (me = Qe("achievements:xp", {
        xp: Ne.toLocaleString(Re)
      })), (0, se.jsxs)("div", {
        className: qe()("AchievementLevelChip", {
          Wide: Me
        }),
        title: Le,
        children: [(0, se.jsxs)("span", {
          className: "AchievementLevelChipBadge",
          style: {
            color: (0, ye.k)(Pe.level)
          },
          children: [(0, se.jsx)(te.b, {
            name: "trophy"
          }), Qe("achievements:accountLevel", {
            level: Pe.level.toLocaleString(Re)
          })]
        }), (Me || void 0 !== me) && (0, se.jsxs)("span", {
          className: "AchievementLevelChipBody",
          children: [Me && (0, se.jsx)("span", {
            className: "AchievementLevelChipBar",
            children: (0, se.jsx)("span", {
              className: "AchievementLevelChipFill",
              style: {
                width: 100 * Pe.xpIntoLevel / Pe.xpForNextLevel + "%"
              }
            })
          }), void 0 !== me && (0, se.jsx)("span", {
            className: "AchievementLevelChipText",
            children: me
          })]
        })]
      })
    }
  },
  44563: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => le
    });
    const Me = 64;
    var qe = Ne(2006),
      ye = Ne(1464),
      Ye = Ne(5338),
      te = Ne(41622);
    async function le(ee) {
      const Pe = await ye.userContextManager.getCurrentUserContext(),
        Ne = [];
      try {
        for (let ye = 0; ye < ee.length; ye += Me) {
          const te = {
              achKeys: ee.slice(ye, ye + Me)
            },
            le = await qe.c.makeSocialApiRequest("/social/claim-achievements", Pe, te, {
              retries: 0
            });
          if (Ne.push(...le.achClaimed), le.achPass) {
            const {
              achPassSeasonId: ee,
              achPassXp: Ne,
              achPassGainedXp: Me
            } = le.achPass;
            Ye.b.noteClaimedXp(Pe, ee, Ne, Me)
          }
        }
      } finally {
        (0, te.g)()
      }
      return Ne
    }
  },
  44540: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => xe,
      f: () => Qe
    });
    var Me = Ne(64),
      qe = Ne(2006),
      ye = Ne(1464),
      Ye = Ne(41622);
    let te = 0;
    const le = new Set;

    function se(ee) {
      te = ee;
      for (const Pe of le) Pe()
    }

    function Qe() {
      const [ee, Pe] = (0, Me.useState)(te > 0);
      return (0, Me.useEffect)((() => {
        const ee = () => {
          Pe(te > 0)
        };
        return ee(), le.add(ee), () => {
          le.delete(ee)
        }
      }), []), ee
    }
    async function xe(ee) {
      se(te + 1);
      try {
        const Pe = {
            achKeys: [...ee]
          },
          Ne = await qe.c.makeSocialApiRequest("/social/set-achievement-showcase", await ye.userContextManager.getCurrentUserContext(), Pe, {
            retries: 0
          });
        return (0, Ye.g)(), Ne.achShowcase
      } finally {
        se(te - 1)
      }
    }
  },
  44549: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Ye,
      f: () => ye
    });
    var Me = Ne(4450);

    function qe(ee, Pe) {
      let Ne = 0;
      for (const ye in ee.unlocks) {
        var qe;
        (null === (qe = (0, Me.j)(ye)) || void 0 === qe ? void 0 : qe.scope) === Pe && Ne++
      }
      return Ne
    }

    function ye(ee) {
      const {
        creatorSet: Pe
      } = ee, Ne = [];
      if (Pe) {
        const {
          scope: ye,
          name: Ye
        } = Pe.game, te = Pe.achievements.map((Pe => {
          const Ne = (0, Me.h)(ye, Pe.id),
            qe = Object.hasOwn(ee.unlocks, Ne) ? ee.unlocks[Ne] : null,
            Ye = Object.hasOwn(ee.counters, Ne) ? ee.counters[Ne] : 0;
          return {
            key: Ne,
            scope: ye,
            id: Pe.id,
            title: Pe.title,
            description: Pe.description,
            unlockedAt: qe,
            progress: null === qe && void 0 !== Pe.target ? {
              value: Math.min(Ye, Pe.target),
              target: Pe.target
            } : null
          }
        }));
        Ne.push({
          scope: ye,
          name: Ye,
          current: !0,
          unlocked: qe(ee, ye),
          total: te.length,
          achievements: [...te.filter((ee => null !== ee.unlockedAt)), ...te.filter((ee => null === ee.unlockedAt))]
        })
      }
      for (const Me of ee.creatorGames) Me.scope !== (null === Pe || void 0 === Pe ? void 0 : Pe.game.scope) && Ne.push({
        scope: Me.scope,
        name: Me.name,
        current: !1,
        unlocked: qe(ee, Me.scope),
        total: null,
        achievements: []
      });
      return Ne
    }

    function Ye(ee, Pe) {
      const Ne = (0, Me.j)(Pe);
      if (!Ne || !(0, Me.i)(Ne.scope)) return null;
      const [qe] = ye(ee), Ye = null !== qe && void 0 !== qe && qe.current && qe.scope === Ne.scope ? qe.achievements.find((ee => ee.key === Pe)) : void 0;
      return Ye ? {
        ...Ye,
        gameName: qe.name
      } : null
    }
  },
  44531: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => Qe,
      g: () => le
    });
    var Me = Ne(64),
      qe = Ne(2006),
      ye = Ne(1458);
    const Ye = 6e4;
    let te = null;

    function le() {
      const {
        userContext: ee,
        isUserContextUpdating: Pe
      } = (0, ye.d)(), [Ne, le] = (0, Me.useState)(null);
      return (0, Me.useEffect)((() => {
        if (Pe) return;
        let Ne = !0;
        return le(null),
          function(ee, Pe) {
            var Ne;
            if ((null === (Ne = te) || void 0 === Ne ? void 0 : Ne.userContext) === ee && Pe - te.requestedAtMs < Ye) return te.response;
            const Me = qe.c.makeSocialApiRequest("/social/get-friends-achievements", ee, {}),
              ye = {
                userContext: ee,
                response: Me,
                requestedAtMs: Pe
              };
            return te = ye, Me.catch((() => {
              te === ye && (te = null)
            })), Me
          }(ee, Date.now()).then((ee => {
            Ne && null !== ee.achHeld && le(ee)
          })).catch((ee => {
            console.error("Failed to load friends' achievements", ee)
          })), () => {
            Ne = !1
          }
      }), [Pe, ee]), Ne
    }
    let se = null;

    function Qe(ee, Pe) {
      if (se) return se(Pe);
      const Ne = {
        achKey: Pe
      };
      return qe.c.makeSocialApiRequest("/social/get-achievement-friends", ee, Ne).then((ee => ee.achFriends))
    }
  },
  44556: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => Qe,
      f: () => xe,
      h: () => Re
    });
    var Me = Ne(64),
      qe = Ne(38434),
      ye = Ne(44114),
      Ye = Ne(44563),
      te = Ne(44540),
      le = Ne(44193),
      se = Ne(44565);
    const Qe = {
        saveShowcase: te.e,
        claim: Ye.c
      },
      xe = {
        achAll: !0
      };

    function Re(ee, Pe) {
      const [Ne, Ye] = (0, Me.useState)(null), te = (0, Me.useRef)(ee);
      (0, Me.useEffect)((() => {
        te.current = ee
      }), [ee]);
      const Qe = (0, se.c)(),
        xe = (0, Me.useMemo)((() => {
          var Pe;
          if (null === ee || void 0 === ee || !ee.achView || !ee.achAll) return null;
          const Me = (null === Ne || void 0 === Ne ? void 0 : Ne.over) === ee ? Ne : null,
            Ye = null === (Pe = ee.achOwnClaimable) || void 0 === Pe ? void 0 : Pe.filter((ee => !(null !== Me && void 0 !== Me && Me.claimed.includes(ee))));
          let te;
          if (Ye && ee.achOwnAll) te = function(ee, Pe, Ne, Me) {
            var Ye;
            const te = {
              ...Pe.achClaims
            };
            for (const qe of Object.keys(Pe.achUnlocks)) Object.hasOwn(te, qe) || Ne.includes(qe) || (te[qe] = 0);
            return (0, ye.c)({
              hasRecord: (null !== (Ye = ee.achView.achXp) && void 0 !== Ye ? Ye : 0) > 0 || Object.keys(Pe.achUnlocks).length > 0,
              releasedScopes: ee.achReleasedScopes,
              scopes: [],
              rewardScopes: [],
              unlocks: Pe.achUnlocks,
              claims: te,
              counters: Pe.achCounters,
              showcase: ee.achView.achShowcase,
              creatorGames: [],
              creatorSet: null,
              companions: {}
            }, qe.c, Me)
          }(ee, ee.achOwnAll, Ye, Qe);
          else {
            const Pe = (0, le.c)(ee.achView, ee.achAll, ee.achReleasedScopes);
            te = Ye ? function(ee, Pe, Ne) {
              const Me = {
                ...ee.claims
              };
              for (const qe of Pe) delete Me[qe];
              const ye = Pe.filter((ee => qe.c.givesClaimAt(ee, Ne))),
                Ye = ye.filter((ee => qe.c.isClaimableIn(ee, [])));
              return {
                ...ee,
                hasRecord: ee.xp > 0 || Object.keys(ee.unlocks).length > 0,
                claims: Me,
                unclaimed: ye,
                claimable: Ye
              }
            }(Pe, Ye, Qe) : Pe
          }
          return null !== Me && void 0 !== Me && Me.showcase ? {
            ...te,
            showcase: Me.showcase
          } : te
        }), [ee, Ne, Qe]);
      if (!Pe) return {
        snapshot: xe,
        saveShowcase: null,
        claims: null
      };
      const Re = ee => {
          const Pe = te.current;
          Pe && Ye((Ne => ee((null === Ne || void 0 === Ne ? void 0 : Ne.over) === Pe ? Ne : {
            over: Pe,
            showcase: null,
            claimed: []
          })))
        },
        Le = async ee => {
          if (ee.length > 0) {
            const Ne = await Pe.claim(ee);
            Re((ee => ({
              ...ee,
              claimed: [...ee.claimed, ...Ne]
            })))
          }
        };
      return {
        snapshot: xe,
        saveShowcase: async ee => {
          const Ne = await Pe.saveShowcase(ee);
          Re((ee => ({
            ...ee,
            showcase: Ne
          })))
        },
        claims: {
          claim: Le,
          claimAll: () => {
            var ee;
            return Le(null !== (ee = null === xe || void 0 === xe ? void 0 : xe.claimable) && void 0 !== ee ? ee : [])
          }
        }
      }
    }
  },
  44565: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => Ye
    });
    var Me = Ne(64),
      qe = Ne(44148),
      ye = Ne(5129);

    function Ye() {
      const [ee, Pe] = (0, Me.useState)(ye.u);
      return (0, Me.useEffect)((() => (0, qe.d)((() => {
        Pe((0, ye.u)())
      }))), []), ee
    }
  },
  44522: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => qe
    });
    var Me = Ne(64);

    function qe(ee) {
      let {
        pages: Pe,
        bodyRef: Ne,
        innerRef: qe,
        tabsRef: ye,
        mountedCount: Ye,
        lastMounted: te,
        placeFocused: le
      } = ee;
      const se = (0, Me.useRef)(new Map),
        [Qe, xe] = (0, Me.useState)(null),
        Re = (0, Me.useRef)(Qe),
        Le = (0, Me.useRef)(0),
        [me, he] = (0, Me.useState)(Pe[0]),
        ue = null !== Qe && void 0 !== Qe ? Qe : Pe.includes(me) ? me : Pe[0],
        He = (0, Me.useRef)(le);
      He.current = le;
      const Xe = ee => {
          Re.current = ee, xe(ee)
        },
        de = ee => {
          var Pe;
          const Me = Ne.current,
            qe = se.current.get(ee);
          void 0 !== qe && (!0 !== (null === (Pe = He.current) || void 0 === Pe ? void 0 : Pe.call(He, qe)) && (null === qe.previousElementSibling ? Me.scrollTop = 0 : qe.scrollIntoView({
            block: "start"
          })), Le.current = Me.scrollTop)
        },
        Ve = () => {
          null !== Re.current && de(Re.current)
        },
        Fe = () => {
          const ee = Ne.current,
            Me = ee.getBoundingClientRect().top,
            qe = Pe.map((ee => {
              var Pe, Ne;
              return (null !== (Pe = null === (Ne = se.current.get(ee)) || void 0 === Ne ? void 0 : Ne.getBoundingClientRect().top) && void 0 !== Pe ? Pe : 1 / 0) - Me
            })),
            ye = null === te && ee.scrollTop + ee.clientHeight >= ee.scrollHeight - 1;
          he(Pe[function(ee, Pe) {
            if (Pe) return ee.length - 1;
            const Ne = ee.findLastIndex((ee => ee <= 1));
            return Math.max(0, Ne)
          }(qe, ye)])
        },
        Se = () => {
          null !== Re.current && (Xe(null), Fe())
        };
      (0, Me.useLayoutEffect)((() => {
        null === Re.current || Pe.includes(Re.current) || Se()
      })), (0, Me.useLayoutEffect)((() => {
        const ee = Re.current;
        null !== ee && (null === te || Pe.indexOf(te) < Pe.indexOf(ee)) && de(ee)
      }), [Ye]), (0, Me.useEffect)((() => {
        const ee = new ResizeObserver(Ve);
        return ee.observe(Ne.current), ee.observe(qe.current), () => {
          ee.disconnect()
        }
      }), []);
      const Ze = (0, Me.useRef)(new Map);
      return {
        lit: ue,
        held: Qe,
        jumpTo: ee => {
          Xe(ee), de(ee)
        },
        placeHeld: Ve,
        sectionRef: ee => {
          let Pe = Ze.current.get(ee);
          return void 0 === Pe && (Pe = Pe => {
            Pe ? se.current.set(ee, Pe) : se.current.delete(ee)
          }, Ze.current.set(ee, Pe)), Pe
        },
        scrollerProps: {
          onScroll: () => {
            null === Re.current ? Fe() : Math.abs(Ne.current.scrollTop - Le.current) > 1 && Se()
          },
          onClick: ee => {
            var Pe;
            null !== (Pe = ye.current) && void 0 !== Pe && Pe.contains(ee.target) || Se()
          },
          onFocus: ee => {
            var Pe;
            const Ne = null === Re.current ? null : se.current.get(Re.current);
            !Ne || Ne.contains(ee.target) || null !== (Pe = ye.current) && void 0 !== Pe && Pe.contains(ee.target) || Se()
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);