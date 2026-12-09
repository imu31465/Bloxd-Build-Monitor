export const id = 347;
export const ids = [347];
export const modules = {
  45379: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => SQ
    });
    var le = je(69),
      Me = je(1315),
      ae = je.n(Me),
      Re = je(39906),
      ne = je(1412),
      Ye = je(1676),
      re = je(6210),
      oe = je(45383),
      Ke = je(39885),
      ie = je(39898),
      Ae = je(1515);

    function we(ee) {
      let {
        badge: Qe,
        rarities: je,
        picked: le,
        onPick: Me,
        dragProps: Re,
        endsIn: Ye = null,
        caption: re = null
      } = ee;
      const {
        t: we,
        selectedLanguage: fe
      } = (0, ne.F)(), {
        face: Ne
      } = Qe, Pe = Qe.tiers.length > 1, me = je.get(Ne.key), pe = (0, oe.k)(Qe), ce = null !== pe, ve = [(0, ie.G)(we, Ne), ...me ? [(0, ie.u)(we, fe.code, me)] : [], ...ce ? [we("achievements:toClaimTag")] : [], ...Ye ? [(0, ie.n)(we, fe.code, Ye)] : [], ...null !== re ? [re] : []].join(" \xb7 ");
      return (0, Ae.jsxs)("button", {
        ...Re,
        type: "button",
        className: ae()("AchievementCabinetBadge", {
          Picked: le,
          ToClaim: ce
        }),
        "aria-pressed": le,
        title: ve,
        onClick: ee => {
          Me(ee.currentTarget)
        },
        children: [(0, Ae.jsxs)("span", {
          className: "AchievementCabinetBadgeTile",
          children: [(0, Ae.jsx)(Ke.d, {
            scope: Ne.scope,
            id: Ne.id,
            locked: null === Ne.unlockedAt,
            hidden: Ne.hidden,
            lockBadge: !1
          }), pe && (0, Ae.jsx)("span", {
            className: ae()("AchievementCabinetBadgeClaim", {
              Here: pe.here
            })
          }), Ye && (0, Ae.jsx)("span", {
            className: "AchievementCabinetBadgeEndsIn",
            children: (0, ie.C)(we, fe.code, Ye)
          }), Pe && (0, Ae.jsx)("span", {
            className: "AchievementCabinetBadgeTiers",
            children: Qe.tiers.map((ee => (0, Ae.jsx)("span", {
              className: ae()("AchievementCabinetBadgeTier", {
                Earned: null !== ee.unlockedAt,
                ToClaim: ee.toClaim
              })
            }, ee.key)))
          })]
        }), null !== re && (0, Ae.jsx)("span", {
          className: "AchievementCabinetBadgeCaption",
          children: re
        })]
      })
    }
    var fe = je(1768),
      Ne = je(1652),
      Pe = je(45395),
      me = je(45399),
      pe = je(706),
      ce = je(151);
    const ve = 5;

    function Se(ee, Qe) {
      return null !== Qe && ee.achName.toLowerCase() === Qe.toLowerCase()
    }
    var he = je(4890),
      Ge = je(4402),
      Fe = je(1333),
      ge = je(1987),
      te = je(45405);

    function Be(ee) {
      let {
        friends: Qe,
        achievementKey: je,
        companion: Me
      } = ee;
      const {
        t: Re,
        selectedLanguage: re
      } = (0, ne.F)(), {
        userContext: oe
      } = (0, Fe.c)(), [Ke, ie] = (0, le.useState)(null), [we, fe] = (0, le.useState)(null), Ne = (0, le.useRef)(!0);
      (0, le.useEffect)((() => (Ne.current = !0, () => {
        Ne.current = !1
      })), []);
      const Pe = function(ee, Qe, je) {
        const le = (0, ce.c)(ee.achHeld, Qe);
        if (!le) return null;
        const Me = le.achNamed.map((Qe => ee.achFriends[Qe]));
        null !== le.achWith && (Me.push(ee.achFriends[le.achWith]), Me.sort(((ee, Qe) => ee.achName.localeCompare(Qe.achName))));
        const ae = ee => Se(ee, je),
          Re = Me.some(ae),
          ne = Re ? le.achCount - 1 : le.achCount;
        return 0 === ne ? null : {
          count: ne,
          named: Me.filter((ee => !ae(ee))).slice(0, ve),
          others: Re
        }
      }(Qe, je, Me);
      if (!Pe) return null;
      const me = (null === Ke || void 0 === Ke ? void 0 : Ke.key) === je ? function(ee, Qe) {
          return ee.filter((ee => !Se(ee, Qe)))
        }(Ke.friends, Me) : null,
        pe = me && me.length > 0 ? me : null,
        he = null !== pe && void 0 !== pe ? pe : Pe.named,
        Ge = pe ? 0 : Pe.count - Pe.named.length,
        Be = pe ? pe.length : Pe.count;
      return (0, Ae.jsxs)("div", {
        className: "AchievementFriendsLine",
        children: [(0, Ae.jsxs)("span", {
          className: "AchievementFriendsLineCount",
          children: [(0, Ae.jsx)(Ye.e, {
            name: "user-group"
          }), ze(Re, Be.toLocaleString(re.code), 1 === Be, Pe.others)]
        }), he.length > 0 && (0, Ae.jsxs)("span", {
          className: ae()("AchievementFriendsLineNames", {
            AchievementFriendsLineEveryone: null !== pe
          }),
          children: [he.map((ee => (0, Ae.jsx)(Le, {
            friend: ee
          }, ee.achName))), Ge > 0 && (0, Ae.jsx)("button", {
            type: "button",
            className: "AchievementFriendsLineMore",
            disabled: we === je,
            onClick: () => {
              if (we === je) return;
              const ee = je;
              fe(ee), (0, te.b)(oe, ee).then((Qe => {
                Ne.current && Qe && Qe.length > 0 && ie({
                  key: ee,
                  friends: Qe
                })
              })).catch((ee => {
                console.error("Failed to load an achievement's friends", ee), Ne.current && ge.h.showMessage({
                  translationKey: "achievements:friendsMoreFailed"
                })
              })).finally((() => {
                Ne.current && fe((Qe => Qe === ee ? null : Qe))
              }))
            },
            children: Re("achievements:friendsMore", {
              count: Ge.toLocaleString(re.code)
            })
          })]
        })]
      })
    }

    function ze(ee, Qe, je, le) {
      return le ? je ? ee("achievements:otherFriendsHaveOne") : ee("achievements:otherFriendsHaveMany", {
        count: Qe
      }) : je ? ee("achievements:friendsHaveOne") : ee("achievements:friendsHaveMany", {
        count: Qe
      })
    }

    function Le(ee) {
      let {
        friend: Qe
      } = ee;
      const je = (0, le.useRef)(null);
      return (0, le.useEffect)((() => () => {
        Ge.d.release(je)
      }), []), (0, Ae.jsx)("button", {
        ref: je,
        type: "button",
        className: "AchievementFriendName",
        [Ge.f]: !0,
        onClick: () => {
          const ee = (0, he.e)(Qe.achName);
          Ge.d.toggle(je, {
            playerSocialPreview: null !== ee && void 0 !== ee ? ee : Te(Qe),
            isFriend: !0,
            showLocation: void 0 !== ee,
            anchor: je.current
          })
        },
        children: Qe.achName
      })
    }

    function Te(ee) {
      return {
        isError: !1,
        name: ee.achName,
        urlId: ee.achUrlId,
        ranks: [],
        cosmetics: {},
        nameColour: pe.b,
        location: {
          status: "offline"
        }
      }
    }
    var Ue = je(45411),
      qe = je(45416),
      Je = je(45424),
      We = je(45431);

    function Ce(ee) {
      let {
        badge: Qe,
        snapshot: je,
        context: Me,
        shownKey: Re,
        onShowTier: we,
        onClose: Ne,
        nowMs: pe
      } = ee;
      const {
        t: ce,
        selectedLanguage: ve
      } = (0, ne.F)(), Se = (0, oe.A)(Qe, Re), he = (0, oe.w)(Qe, Se), Ge = null === Se.unlockedAt, Fe = (0, ie.k)(ce, Se), ge = Ge ? Se : Qe.next, te = null === ge || null === ge.countsIn || ge.hidden ? null : (0, ie.i)(ce, ge.countsIn, ge.scope, ge.countsInMaxPerMinute), ze = Me.rarities.get(Se.key), Le = Ge || Se.toClaim ? (0, ie.R)(ce, ve.code, Se.xp) : null, Te = (0, Ue.f)(ce, ve.code, Se, pe), qe = (0, le.useRef)(null), Je = (0, le.useRef)(null), {
        after: Ce
      } = (0, re.e)(qe, "y", Se.key), be = (0, le.useRef)(!0);
      return (0, le.useEffect)((() => {
        var ee;
        null === Re || be.current || (null === (ee = Je.current) || void 0 === ee || ee.focus());
        be.current = !1
      }), [Re]), (0, Ae.jsxs)("div", {
        ref: qe,
        className: ae()("AchievementCabinetDetail", (0, me.d)(Se.difficulty), {
          MoreBelow: Ce
        }),
        children: [(0, Ae.jsx)(fe.T, {
          className: "AchievementCabinetDetailClose",
          ariaLabel: ce("notifications:close"),
          onClick: Ne,
          children: (0, Ae.jsx)(Ye.e, {
            name: "xmark"
          })
        }), (0, Ae.jsxs)("div", {
          ref: Je,
          className: "AchievementCabinetDetailHead",
          tabIndex: -1,
          children: [(0, Ae.jsx)(Ke.d, {
            className: "AchievementCabinetDetailIcon",
            scope: Se.scope,
            id: Se.id,
            locked: Ge,
            hidden: Se.hidden
          }), (0, Ae.jsxs)("div", {
            className: "AchievementCabinetDetailHeading",
            children: [(0, Ae.jsx)("span", {
              className: "AchievementCabinetDetailTitle",
              children: (0, ie.G)(ce, Se)
            }), (0, Ae.jsxs)("span", {
              className: "AchievementCabinetDetailSub",
              children: [(0, Ae.jsx)("span", {
                children: (0, ie.v)(ce, Se.scope)
              }), Se.tier && (0, Ae.jsx)("span", {
                children: (0, ie.y)(ce, Se.tier)
              }), (0, Ae.jsx)(me.c, {
                difficulty: Se.difficulty
              }), null !== Le && (0, Ae.jsx)("span", {
                children: Le
              }), Se.toClaim && (0, Ae.jsx)("span", {
                className: "AchievementCabinetDetailClaimTag",
                children: ce("achievements:toClaimTag")
              }), null !== Te && (0, Ae.jsx)("span", {
                children: Te
              })]
            })]
          })]
        }), (Fe || null !== te) && (0, Ae.jsxs)("p", {
          className: "AchievementCabinetDetailDescription",
          children: [Fe, null !== te && (0, Ae.jsx)(He, {
            text: te
          })]
        }), (0, Ae.jsx)(ye, {
          view: Se
        }), ze && (0, Ae.jsx)(We.d, {
          rarity: ze
        }), null !== Se.companion && (0, Ae.jsxs)("span", {
          className: "AchievementCabinetDetailCompanion",
          children: [(0, Ae.jsx)(Ye.e, {
            name: "user-group"
          }), ce("achievements:earnedWith", {
            name: Se.companion
          })]
        }), Me.friends && (0, Ae.jsx)(Be, {
          friends: Me.friends,
          achievementKey: Se.key,
          companion: Se.companion
        }), (Me.claims || Me.saveShowcase) && (0, Ae.jsxs)("div", {
          className: ae()("AchievementCabinetDetailActions", {
            Hidden: Ge
          }),
          children: [Me.claims && (0, Ae.jsx)(Pe.d, {
            badge: Qe,
            claims: Me.claims,
            className: "AchievementCabinetDetailAction",
            failedClassName: "AchievementCabinetDetailActionFailed"
          }), null !== Qe.face.unlockedAt && Me.saveShowcase && (0, Ae.jsx)(se, {
            badge: Qe,
            snapshot: je,
            save: Me.saveShowcase
          })]
        }), he.length > 0 && (0, Ae.jsx)("ol", {
          className: "AchievementCabinetTiers",
          children: he.map((ee => (0, Ae.jsx)("li", {
            children: (0, Ae.jsx)(Ie, {
              view: ee,
              next: ee === Qe.next,
              onPick: () => {
                we(ee.key)
              }
            })
          }, ee.key)))
        })]
      })
    }

    function ye(ee) {
      let {
        view: Qe
      } = ee;
      const {
        t: je,
        selectedLanguage: le
      } = (0, ne.F)();
      return null !== Qe.unlockedAt ? (0, Ae.jsx)("span", {
        className: "AchievementCabinetDetailDate",
        children: Qe.undated ? je("achievements:earned") : je("achievements:unlockedOn", {
          date: (0, ie.d)(le.code, Qe.unlockedAt)
        })
      }) : Qe.hidden ? (0, Ae.jsx)("span", {
        className: "AchievementCabinetDetailSecret",
        children: je("achievements:secretProgress")
      }) : Qe.progress && (0, Ae.jsx)(Je.b, {
        value: Qe.progress.value,
        target: Qe.progress.target
      })
    }

    function Ie(ee) {
      let {
        view: Qe,
        next: je,
        onPick: le
      } = ee;
      const {
        t: Me,
        selectedLanguage: Re
      } = (0, ne.F)(), Ye = null === Qe.unlockedAt, re = Ye ? (0, ie.R)(Me, Re.code, Qe.xp) : Qe.undated ? Me("achievements:earned") : (0, ie.d)(Re.code, Qe.unlockedAt);
      return (0, Ae.jsxs)("button", {
        type: "button",
        className: ae()("AchievementCabinetTier", (0, me.d)(Qe.difficulty), {
          Locked: Ye,
          Next: je
        }),
        onClick: le,
        children: [(0, Ae.jsx)(Ke.d, {
          scope: Qe.scope,
          id: Qe.id,
          locked: Ye,
          hidden: Qe.hidden,
          lockBadge: !1
        }), (0, Ae.jsxs)("span", {
          className: "AchievementCabinetTierBody",
          children: [(0, Ae.jsxs)("span", {
            className: "AchievementCabinetTierTitle",
            children: [(0, Ae.jsx)("span", {
              children: (0, ie.G)(Me, Qe)
            }), (0, Ae.jsxs)("span", {
              className: "AchievementCabinetTierMeta",
              children: [(0, Ae.jsx)(me.c, {
                difficulty: Qe.difficulty
              }), null !== re && (0, Ae.jsxs)("span", {
                children: [re, Qe.toClaim && (0, Ae.jsxs)(Ae.Fragment, {
                  children: [" \xb7 ", (0, Ae.jsx)("span", {
                    className: "AchievementCabinetTierClaim",
                    children: Me("achievements:toClaimTag")
                  })]
                })]
              })]
            })]
          }), (0, Ae.jsx)("span", {
            className: "AchievementCabinetTierDescription",
            children: (0, ie.k)(Me, Qe)
          }), je && (0, Ae.jsx)(ye, {
            view: Qe
          })]
        })]
      })
    }

    function He(ee) {
      let {
        text: Qe
      } = ee;
      return (0, Ae.jsx)(Ne.g, {
        delayShow: 0,
        tapToggles: !0,
        edgeGap: 8,
        tooltipInner: (0, Ae.jsx)("div", {
          className: "CircleInfoTooltip",
          children: Qe
        }),
        children: (0, Ae.jsx)("button", {
          type: "button",
          className: "AchievementCabinetDetailCountsIn",
          "aria-label": Qe,
          children: (0, Ae.jsx)(Ye.e, {
            name: "circle-question"
          })
        })
      })
    }

    function se(ee) {
      let {
        badge: Qe,
        snapshot: je,
        save: Me
      } = ee;
      const {
        t: ae
      } = (0, ne.F)(), [re, Ke] = (0, le.useState)(!1), ie = (0, qe.c)(), [we, Pe] = (0, le.useState)(null), me = ee => (0, oe.e)(Qe, ee), pe = je.showcase.some(me), ce = !pe && je.showcase.length >= Re.f;
      return (0, Ae.jsxs)(Ae.Fragment, {
        children: [(0, Ae.jsx)(Ne.g, {
          tooltipInner: ae("achievements:showcaseFull"),
          hideTooltip: !ce,
          children: (0, Ae.jsxs)(fe.$, {
            className: "AchievementCabinetDetailAction",
            active: pe,
            disabled: ce || re || ie,
            onClick: () => {
              const ee = Qe.face.key;
              Ke(!0), Pe(null), Me(pe ? je.showcase.filter((ee => !me(ee))) : [...je.showcase, ee]).catch((Qe => {
                console.warn("Couldn't save the achievement showcase", Qe), Pe(ee)
              })).finally((() => {
                Ke(!1)
              }))
            },
            children: [(0, Ae.jsx)(Ye.e, {
              name: "star"
            }), ae(pe ? "achievements:showcaseRemove" : "achievements:showcaseAdd")]
          })
        }), we === Qe.face.key && (0, Ae.jsx)("span", {
          className: "AchievementCabinetDetailActionFailed",
          children: ae("achievements:showcaseFailed")
        })]
      })
    }

    function be(ee) {
      let {
        groups: Qe,
        rarities: je,
        picked: le,
        onPick: Me,
        dragProps: ae
      } = ee;
      const {
        t: Re,
        selectedLanguage: Ye
      } = (0, ne.F)();
      return (0, Ae.jsxs)("section", {
        className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
        children: [(0, Ae.jsx)("div", {
          className: "AchievementCabinetShelfLabel",
          children: (0, Ae.jsx)("span", {
            children: Re("achievements:limitedTime")
          })
        }), Qe.map((ee => {
          var Qe;
          let {
            set: ne,
            badges: re
          } = ee;
          return (0, Ae.jsxs)("div", {
            className: "AchievementCabinetLimitedTimeGroup",
            children: [ne && (0, Ae.jsx)("span", {
              className: "AchievementCabinetLimitedTimeGame",
              children: (0, ie.v)(Re, ne.scope)
            }), (0, Ae.jsx)("div", {
              className: "AchievementCabinetShelfItems",
              children: re.map((ee => {
                const Qe = (0, Ue.i)(ee.face.definition);
                return (0, Ae.jsx)(we, {
                  badge: ee,
                  rarities: je,
                  picked: ee === le,
                  onPick: Qe => {
                    Me(ee.key, Qe)
                  },
                  dragProps: ae(ee),
                  caption: null === Qe ? null : (0, ie.g)(Ye.code, Qe)
                }, ee.key)
              }))
            })]
          }, null !== (Qe = null === ne || void 0 === ne ? void 0 : ne.scope) && void 0 !== Qe ? Qe : "")
        }))]
      })
    }
    var de = je(45436),
      ke = je(45391),
      Oe = je(45452);

    function Xe(ee) {
      let {
        snapshot: Qe,
        sets: je,
        onPick: Me,
        onCreatorGames: Re
      } = ee;
      const {
        t: Ye
      } = (0, ne.F)(), oe = (0, Oe.f)(Qe), Ke = (0, le.useRef)(null), we = `${je.map((ee=>ee.scope)).join()}/${oe.length>0}`, {
        before: fe,
        after: Ne
      } = (0, re.e)(Ke, "x", we), Pe = (ee, Qe) => {
        const je = Ke.current,
          le = ee * je.clientWidth * .75,
          Me = (0, re.c)(je, "x", je.scrollLeft + le),
          ae = ee < 0 ? je.firstElementChild : je.lastElementChild;
        (ee < 0 ? !Me.before : !Me.after) && ae instanceof HTMLElement && document.activeElement === Qe && Qe.matches(":focus-visible") && ae.focus({
          preventScroll: !0
        }), je.scrollBy({
          left: le,
          behavior: "smooth"
        })
      };
      return (0, Ae.jsxs)("div", {
        className: "AchievementSetPickerFrame",
        children: [fe && (0, Ae.jsx)(xe, {
          direction: -1,
          onClick: Pe
        }), (0, Ae.jsxs)("div", {
          ref: Ke,
          className: ae()("AchievementSetPicker", {
            FadeBefore: fe,
            FadeAfter: Ne
          }),
          children: [je.map((ee => {
            const je = (0, ke.q)(Qe, ee);
            return (0, Ae.jsx)(Ee, {
              name: (0, ie.v)(Ye, ee.scope),
              count: Ye("achievements:unlockedCount", {
                unlocked: je.unlocked,
                total: je.total
              }),
              toClaim: je.toClaim,
              mastered: je.mastered,
              onClick: () => {
                Me(ee.scope)
              }
            }, ee.scope)
          })), oe.length > 0 && (0, Ae.jsx)(Ee, {
            name: Ye("achievements:creatorGames"),
            count: Ye("achievements:creatorUnlockedCount", {
              count: oe.reduce(((ee, Qe) => ee + Qe.unlocked), 0)
            }),
            mastered: !1,
            onClick: Re
          })]
        }), Ne && (0, Ae.jsx)(xe, {
          direction: 1,
          onClick: Pe
        })]
      })
    }

    function xe(ee) {
      let {
        direction: Qe,
        onClick: je
      } = ee;
      const {
        t: le
      } = (0, ne.F)();
      return (0, Ae.jsx)("button", {
        type: "button",
        className: ae()("AchievementSetPickerArrow", Qe < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
        "aria-label": le(Qe < 0 ? "achievements:setsBack" : "achievements:setsMore"),
        "data-pad-ignore": !0,
        onClick: ee => {
          je(Qe, ee.currentTarget)
        },
        children: (0, Ae.jsx)(Ye.e, {
          name: Qe < 0 ? "caret-left" : "caret-right"
        })
      })
    }

    function Ee(ee) {
      let {
        name: Qe,
        count: je,
        toClaim: le = 0,
        mastered: Me,
        onClick: Re
      } = ee;
      const {
        t: Ye,
        selectedLanguage: re
      } = (0, ne.F)(), oe = Ye("achievements:toClaim", {
        count: le.toLocaleString(re.code)
      });
      return (0, Ae.jsxs)("div", {
        ...(0, fe.gb)({
          focusOnClick: !1
        }),
        className: ae()("AchievementSetPickerChip", {
          Mastered: Me
        }),
        onClick: Re,
        children: [(0, Ae.jsx)("span", {
          className: "AchievementSetPickerName",
          children: Qe
        }), (0, Ae.jsx)("span", {
          className: "AchievementSetPickerCount",
          children: je
        }), le > 0 && (0, Ae.jsx)("span", {
          className: "AchievementSetPickerClaim",
          title: oe,
          "aria-label": oe,
          children: le.toLocaleString(re.code)
        })]
      })
    }

    function Ve(ee, Qe, je) {
      const le = [...ee];
      return je < le.length ? [le[Qe], le[je]] = [le[je], le[Qe]] : le.push(...le.splice(Qe, 1)), le
    }

    function ue(ee, Qe, je) {
      let le;
      if ("shelf" === Qe.from) {
        if (null === Qe.badge.face.unlockedAt || "off" === je) return null;
        le = function(ee, Qe, je) {
          const le = ee.findIndex((ee => (0, oe.e)(Qe, ee))),
            Me = [...ee];
          return -1 !== le ? (Me[le] = Qe.face.key, Ve(Me, le, je)) : (je < Me.length ? Me[je] = Qe.face.key : Me.push(Qe.face.key), Me)
        }(ee, Qe.badge, je)
      } else {
        if (Qe.index < 0 || Qe.index >= ee.length) return null;
        const {
          index: Me
        } = Qe;
        le = "off" === je ? ee.filter(((ee, Qe) => Qe !== Me)) : Ve(ee, Me, je)
      }
      return le.length === ee.length && le.every(((Qe, je) => Qe === ee[je])) || le.length > Re.f ? null : le
    }
    const Ze = 400,
      De = 8,
      eQ = 24,
      QQ = 48,
      jQ = .84,
      lQ = 50,
      MQ = "data-achievement-drop",
      aQ = {
        phase: "idle"
      },
      RQ = {
        type: "none"
      };

    function nQ(ee, Qe) {
      return {
        state: ee,
        effect: Qe
      }
    }

    function YQ(ee) {
      return nQ(aQ, "dragging" === ee.phase ? {
        type: "cancel"
      } : "pending" === ee.phase ? {
        type: "release"
      } : RQ)
    }

    function rQ(ee, Qe, je) {
      return Math.hypot(Qe - ee.startX, je - ee.startY) > De
    }

    function oQ(ee) {
      return String(ee)
    }
    var KQ = je(11222);
    const iQ = 600,
      AQ = 150;

    function wQ(ee, Qe) {
      var je, le, Me;
      return "off" === (Me = null === (je = document.elementFromPoint(ee, Qe)) || void 0 === je || null === (le = je.closest(`[${MQ}]`)) || void 0 === le ? void 0 : le.getAttribute(MQ)) || "row" === Me ? Me : null !== Me && void 0 !== Me && /^\d+$/.test(Me) ? Number(Me) : null
    }

    function fQ(ee) {
      const Qe = new AbortController;
      window.addEventListener("click", (je => {
        je.target instanceof Node && ee.contains(je.target) && (je.preventDefault(), je.stopPropagation()), Qe.abort()
      }), {
        capture: !0,
        signal: Qe.signal
      }), setTimeout((() => {
        Qe.abort()
      }), iQ)
    }

    function NQ(ee, Qe, je, le, Me, ae, Re) {
      let ne, Ye = aQ,
        re = 0,
        oe = 0,
        Ke = null,
        ie = {
          x: ee.clientX,
          y: ee.clientY
        },
        Ae = !1,
        we = !1;
      const fe = new AbortController,
        Ne = ee.target instanceof Node && ee.target !== Qe ? ee.target : null;
      null === Ne || void 0 === Ne || Ne.addEventListener("touchmove", Me, {
        passive: !1,
        signal: fe.signal
      });
      const Pe = () => {
          if (null === Ke) return null;
          const ee = (Qe = ie.x, je = ie.y, le = Ke.height, {
            x: Qe,
            y: je - eQ - le / 2
          });
          var Qe, je, le;
          Ke.moveTo(ee.x, ee.y);
          const Me = wQ(ee.x, ee.y);
          return we = "number" === typeof Me || "row" === Me, "row" === Me ? null : Me
        },
        me = (ee, Qe) => {
          ie = {
            x: ee,
            y: Qe
          }, ae().over(je, Pe())
        },
        pe = ee => {
          const Qe = ee - oe;
          if (oe = ee, re = requestAnimationFrame(pe), null === le || !Ae || we) return;
          const je = le.getBoundingClientRect(),
            Me = le.scrollTop;
          le.scrollTop += function(ee, Qe, je, le) {
            const Me = Math.min(QQ, (je - Qe) / 3);
            if (Me <= 0) return 0;
            const ae = ee < Qe + Me ? -(Qe + Me - ee) : ee > je - Me ? ee - (je - Me) : 0;
            if (0 === ae) return 0;
            const Re = Math.ceil(jQ * Math.min(le, lQ) * Math.min(1, Math.abs(ae) / Me));
            return Math.sign(ae) * Re
          }(ie.y, je.top, je.bottom, Qe), le.scrollTop !== Me && me(ie.x, ie.y)
        },
        ce = ee => {
          var je;
          clearTimeout(ne), cancelAnimationFrame(re), fe.abort(), null === (je = Ke) || void 0 === je || je.remove(), Ke = null, ee && fQ(Qe), Re()
        },
        ve = ee => {
          switch (ee.type) {
            case "none":
              return;
            case "wait":
              return void(ne = setTimeout((() => {
                Se({
                  type: "hold"
                })
              }), Ze));
            case "release":
              return void ce(!1);
            case "pickUp":
              return KQ.e.play("badgePickedUp"), Ke = function(ee) {
                var Qe, je;
                const le = null !== (Qe = ee.querySelector(".AchievementIcon")) && void 0 !== Qe ? Qe : ee,
                  Me = document.createElement("div");
                Me.className = "AchievementShowcaseTouchDragBadge", Me.style.fontSize = getComputedStyle(ee).fontSize, Me.append(le.cloneNode(!0)), (null !== (je = ee.closest(".AchievementCabinetView")) && void 0 !== je ? je : document.body).append(Me);
                const ae = Me.getBoundingClientRect();
                return {
                  height: ae.height,
                  moveTo: (ee, Qe) => {
                    Me.style.transform = `translate(${ee-ae.left-ae.width/2}px, ${Qe-ae.top-ae.height/2}px)`
                  },
                  remove: () => {
                    Me.remove()
                  }
                }
              }(Qe), ae().pickUp(je), me(ee.x, ee.y), void(re = requestAnimationFrame((ee => {
                oe = ee, pe(ee)
              })));
            case "drag":
              return Ae = ee.moved, void me(ee.x, ee.y);
            case "drop": {
              ie = {
                x: ee.x,
                y: ee.y
              };
              const Qe = Pe();
              return ce(!0), void ae().drop(je, Qe)
            }
            case "cancel":
              return ce(!0), void ae().cancel();
            case "tap":
              return ce(!1), ae().cancel(), Qe.click(), void fQ(Qe)
          }
        },
        Se = ee => {
          const Qe = function(ee, Qe) {
            switch (Qe.type) {
              case "press": {
                if ("idle" !== ee.phase) return nQ(ee, RQ);
                const {
                  pointerId: je,
                  x: le,
                  y: Me
                } = Qe;
                return nQ({
                  phase: "pending",
                  pointerId: je,
                  startX: le,
                  startY: Me,
                  x: le,
                  y: Me
                }, {
                  type: "wait"
                })
              }
              case "pointerDown":
                return "idle" === ee.phase || Qe.pointerId === ee.pointerId ? nQ(ee, RQ) : YQ(ee);
              case "move": {
                if ("idle" === ee.phase || Qe.pointerId !== ee.pointerId) return nQ(ee, RQ);
                const {
                  x: je,
                  y: le
                } = Qe;
                if ("pending" === ee.phase) return rQ(ee, je, le) ? YQ(ee) : nQ({
                  ...ee,
                  x: je,
                  y: le
                }, RQ);
                const Me = ee.moved || rQ(ee, je, le);
                return nQ({
                  ...ee,
                  moved: Me
                }, {
                  type: "drag",
                  x: je,
                  y: le,
                  moved: Me
                })
              }
              case "hold":
                return "pending" !== ee.phase ? nQ(ee, RQ) : nQ({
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
                return "idle" === ee.phase || Qe.pointerId !== ee.pointerId ? nQ(ee, RQ) : "pending" === ee.phase ? nQ(aQ, {
                  type: "release"
                }) : nQ(aQ, ee.moved || rQ(ee, Qe.x, Qe.y) ? {
                  type: "drop",
                  x: Qe.x,
                  y: Qe.y
                } : {
                  type: "tap"
                });
              case "cancel":
                return "idle" === ee.phase || void 0 !== Qe.pointerId && Qe.pointerId !== ee.pointerId ? nQ(ee, RQ) : YQ(ee)
            }
          }(Ye, ee);
          Ye = Qe.state, ve(Qe.effect)
        },
        {
          signal: he
        } = fe;
      return window.addEventListener("pointerdown", (ee => {
        Se({
          type: "pointerDown",
          pointerId: ee.pointerId
        })
      }), {
        capture: !0,
        signal: he
      }), window.addEventListener("pointermove", (ee => {
        Se({
          type: "move",
          pointerId: ee.pointerId,
          x: ee.clientX,
          y: ee.clientY
        })
      }), {
        signal: he
      }), window.addEventListener("pointerup", (ee => {
        Se({
          type: "up",
          pointerId: ee.pointerId,
          x: ee.clientX,
          y: ee.clientY
        })
      }), {
        signal: he
      }), window.addEventListener("pointercancel", (ee => {
        Se({
          type: "cancel",
          pointerId: ee.pointerId
        })
      }), {
        signal: he
      }), window.addEventListener("contextmenu", (ee => {
        ee.preventDefault()
      }), {
        capture: !0,
        signal: he
      }), window.addEventListener("visibilitychange", (() => {
        document.hidden && Se({
          type: "cancel"
        })
      }), {
        signal: he
      }), window.addEventListener("blur", (() => {
        Se({
          type: "cancel"
        })
      }), {
        signal: he
      }), Se({
        type: "press",
        pointerId: ee.pointerId,
        x: ee.clientX,
        y: ee.clientY
      }), {
        dispatch: Se,
        dragging: () => "dragging" === Ye.phase
      }
    }

    function PQ(ee, Qe, je) {
      const [Me, ae] = (0, le.useState)(null), [Re, ne] = (0, le.useState)(null), [Ye, re] = (0, le.useState)((() => window.matchMedia("(pointer: fine)").matches)), oe = (0, le.useRef)(void 0), Ke = () => {
        clearTimeout(oe.current), ae(null), ne(null)
      }, ie = function(ee, Qe) {
        const je = (0, le.useRef)(Qe);
        je.current = Qe;
        const Me = (0, le.useRef)(null),
          ae = (0, le.useCallback)((() => {
            var ee;
            null === (ee = Me.current) || void 0 === ee || ee.dispatch({
              type: "cancel"
            })
          }), []);
        (0, le.useEffect)((() => ae), [ae]);
        const Re = (0, le.useRef)({
          swiped: !1,
          lastScrollAt: -1 / 0
        });
        (0, le.useEffect)((() => {
          const Qe = ee.current;
          if (null === Qe) return;
          const je = new AbortController,
            {
              signal: le
            } = je;
          return Qe.addEventListener("scroll", (() => {
            Re.current.lastScrollAt = performance.now()
          }), {
            passive: !0,
            signal: le
          }), Qe.addEventListener("pointercancel", (() => {
            Re.current.swiped = !0
          }), {
            signal: le
          }), window.addEventListener("pointerup", (() => {
            Re.current.swiped = !1
          }), {
            signal: le
          }), () => {
            je.abort()
          }
        }), [ee]);
        const ne = (0, le.useCallback)((ee => {
            var Qe;
            null !== (Qe = Me.current) && void 0 !== Qe && Qe.dragging() && ee.cancelable && ee.preventDefault()
          }), []),
          Ye = (0, le.useCallback)((ee => {
            null === ee || void 0 === ee || ee.addEventListener("touchmove", ne, {
              passive: !1
            })
          }), [ne]);
        return {
          press: (Qe, le, ae) => {
            if (!Qe.isPrimary || null !== Me.current) return;
            if (Re.current.swiped && performance.now() - Re.current.lastScrollAt < AQ) return;
            const Ye = NQ(Qe, le, ae, ee.current, ne, (() => je.current), (() => {
              Me.current === Ye && (Me.current = null)
            }));
            Me.current = Ye
          },
          cancel: ae,
          scrollBlocker: Ye
        }
      }(je, {
        pickUp: ae,
        over: (Qe, je) => {
          ne(null !== je && null !== ue(ee, Qe, je) ? je : null)
        },
        drop: (je, le) => {
          const Me = null === le ? null : ue(ee, je, le);
          Ke(), null !== Me && (null === Qe || void 0 === Qe || Qe(Me))
        },
        cancel: Ke
      }), Ae = ee.join("\n"), {
        cancel: we
      } = ie;
      (0, le.useEffect)((() => {
        we(), clearTimeout(oe.current), ae(null), ne(null)
      }), [Ae, we]);
      const fe = Qe => null === Me ? null : ue(ee, Me, Qe),
        Ne = ee => ({
          [MQ]: oQ(ee),
          onDragOver: Qe => {
            Qe.stopPropagation(), null !== fe(ee) ? (Qe.preventDefault(), Qe.dataTransfer.dropEffect = "move", ne(ee)) : ne(null)
          },
          onDragLeave: Qe => {
            (function(ee) {
              const {
                relatedTarget: Qe,
                currentTarget: je,
                clientX: le,
                clientY: Me
              } = ee;
              if (Qe instanceof Node) return !je.contains(Qe);
              const ae = je.getBoundingClientRect();
              return le < ae.left || le >= ae.right || Me < ae.top || Me >= ae.bottom
            })(Qe) && ne((Qe => Qe === ee ? null : Qe))
          },
          onDrop: je => {
            je.preventDefault(), je.stopPropagation();
            const le = fe(ee);
            Ke(), null !== le && (null === Qe || void 0 === Qe || Qe(le))
          }
        }),
        Pe = ee => ({
          ref: ie.scrollBlocker,
          draggable: Ye,
          onPointerDown: Qe => {
            re("mouse" === Qe.pointerType), "mouse" !== Qe.pointerType && ie.press(Qe.nativeEvent, Qe.currentTarget, ee)
          },
          onDragStart: Qe => {
            ! function(ee) {
              ee.dataTransfer.effectAllowed = "move", ee.dataTransfer.setData("text/plain", "")
            }(Qe), clearTimeout(oe.current), oe.current = setTimeout((() => {
              ae(ee)
            }))
          },
          onDragEnd: Ke
        });
      return {
        shelfBadge: ee => null !== Qe && null !== ee.face.unlockedAt ? Pe({
          from: "shelf",
          badge: ee
        }) : void 0,
        slot: (ee, je) => ({
          props: null === Qe ? {} : {
            ...je ? Pe({
              from: "showcase",
              index: ee
            }) : {},
            ...Ne(ee)
          },
          dragged: "showcase" === (null === Me || void 0 === Me ? void 0 : Me.from) && Me.index === ee,
          target: null !== fe(ee),
          over: Re === ee
        }),
        row: () => null === Qe ? {} : {
          [MQ]: oQ("row"),
          onDragOver: ee => {
            ee.stopPropagation(), ne(null)
          },
          onDrop: ee => {
            ee.stopPropagation()
          }
        },
        off: () => null === Qe ? {} : Ne("off")
      }
    }
    const mQ = "(max-width: 600px)",
      pQ = .6,
      cQ = 120;

    function vQ(ee, Qe) {
      return Qe.offsetHeight + (parseFloat(getComputedStyle(ee).rowGap) || 0)
    }

    function SQ(ee) {
      let {
        snapshot: Qe,
        context: je,
        openOnKey: Me = null
      } = ee;
      const {
        t: fe,
        selectedLanguage: Ne
      } = (0, ne.F)(), [Pe, me] = (0, le.useState)(null), pe = (0, le.useRef)(new Map), ce = (0, le.useRef)(null), ve = (0, le.useRef)(null), Se = (0, le.useRef)(null), he = (0, le.useRef)(null), Ge = (0, le.useRef)(null), Fe = (0, Ue.n)(Qe.shown.sets), ge = (0, le.useMemo)((() => (0, oe.o)(Qe, Fe)), [Qe, Fe]), te = ge.map((ee => ee.scope)).join(), Be = void 0 === Qe.otherPlayer || null !== je.saveShowcase, ze = function(ee, Qe) {
        const [je, Me] = (0, le.useState)(null), ae = Qe && !1 !== je, {
          cabinet: Re,
          column: ne,
          showcase: Ye,
          shelves: re
        } = ee;
        (0, le.useLayoutEffect)((() => {
          const ee = Re.current,
            Qe = ne.current,
            je = Ye.current;
          if (null === ee || null === Qe || null === je) return;
          const le = () => {
            const le = window.matchMedia(mQ).matches ? ee.clientHeight * pQ : 0;
            Me(Qe.clientHeight - le - vQ(Qe, je) >= cQ)
          };
          le();
          const ae = new ResizeObserver(le);
          return ae.observe(Qe), ae.observe(je), () => {
            ae.disconnect()
          }
        }), [Re, ne, Ye, ae]);
        const oe = (0, le.useRef)(null);
        return (0, le.useLayoutEffect)((() => {
          if (null === je) return;
          const ee = oe.current;
          if (oe.current = ae, !1 !== ee || !ae) return;
          const Qe = ne.current,
            le = Ye.current,
            Me = re.current,
            Re = null === Me || void 0 === Me ? void 0 : Me.querySelector(".AchievementCabinetBadge.Picked");
          if (Qe && le && Me && Re) {
            const ee = Re.getBoundingClientRect(),
              je = Me.getBoundingClientRect().top - ee.top;
            je > 0 && je < vQ(Qe, le) + ee.height && (Me.scrollTop -= je)
          }
        }), [ne, Ye, re, ae, je]), ae
      }({
        cabinet: Ge,
        column: Se,
        showcase: he,
        shelves: ve
      }, Be && Qe.showcase.length > 0), Le = (0, le.useMemo)((() => (0, Ue.e)(Qe, Fe)), [Qe, Fe]), {
        after: Te
      } = (0, re.e)(ve, "y", `${te}|${ze}|${Le.length>0}`), {
        saveShowcase: Je
      } = je, We = (0, qe.c)(), ye = PQ(Qe.showcase, Je && !We ? ee => {
        Je(ee).catch((ee => {
          console.warn("Couldn't save the achievement showcase", ee)
        }))
      } : null, ve), Ie = (0, le.useMemo)((() => ge.map((ee => ({
        set: ee,
        badges: (0, oe.y)(Qe, ee, Fe),
        mastered: (0, ke.q)(Qe, ee, Fe).mastered,
        retiresAtMs: (0, Ue.k)(ee)
      })))), [Qe, ge, Fe]), He = (0, le.useMemo)((() => [...Ie, ...Le].flatMap((ee => ee.badges))), [Ie, Le]), [se] = (0, le.useState)((() => null !== Me && (0, oe.i)(He, Me) ? Me : null)), [Oe, xe] = (0, le.useState)((() => {
        const ee = null === se ? null : (0, oe.i)(He, se);
        return null === se || null === ee || ee.face.key === se ? null : {
          badgeKey: ee.key,
          tierKey: se
        }
      })), [Ee, Ve] = (0, le.useState)(null !== se), [ue, Ze] = (0, le.useState)((() => ({
        withRecord: Qe.hasRecord,
        key: null !== se && void 0 !== se ? se : (0, oe.s)(Qe, Ie[0].badges)
      })));
      !ue.withRecord && Qe.hasRecord && Ze({
        withRecord: !0,
        key: null !== se && void 0 !== se ? se : (0, oe.s)(Qe, Ie[0].badges)
      }), (0, le.useEffect)((() => {
        if (null === se) return;
        const ee = requestAnimationFrame((() => {
          var ee;
          const Qe = null === (ee = ve.current) || void 0 === ee ? void 0 : ee.querySelector(".AchievementCabinetBadge.Picked");
          null === Qe || void 0 === Qe || Qe.scrollIntoView({
            block: window.matchMedia(mQ).matches ? "start" : "nearest"
          })
        }));
        return () => {
          cancelAnimationFrame(ee)
        }
      }), []);
      const De = null !== Pe && void 0 !== Pe ? Pe : ue.key,
        eQ = null === De ? null : (0, oe.i)(He, De),
        QQ = (ee, Qe) => {
          me(ee), xe(null), Ve(!0), null !== Qe && window.matchMedia(mQ).matches && requestAnimationFrame((() => {
            Qe.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }))
        },
        jQ = Be && (0, Ae.jsxs)("div", {
          ...ye.row(),
          ref: he,
          className: "AchievementCabinetShowcase",
          children: [Array.from({
            length: Re.f
          }, ((ee, je) => {
            const le = je < Qe.showcase.length ? (0, ke.f)(Qe, Qe.showcase[je]) : null,
              Me = ye.slot(je, null !== le),
              Re = {
                ...Me.props,
                className: ae()("AchievementCabinetShowcaseSlot", {
                  Dragged: Me.dragged,
                  DropTarget: Me.target,
                  DropOver: Me.over
                })
              };
            return le ? (0, Ae.jsx)("button", {
              ...Re,
              type: "button",
              onClick: ee => {
                QQ(le.key, ze ? null : ee.currentTarget)
              },
              children: (0, Ae.jsx)(Ke.d, {
                scope: le.scope,
                id: le.id,
                locked: !1
              })
            }, je) : (0, Ae.jsx)("span", {
              ...Re
            }, je)
          })), (0, Ae.jsx)("span", {
            className: "AchievementCabinetShowcaseLabel",
            children: fe("achievements:showcaseLabel")
          })]
        });
      return (0, Ae.jsxs)("div", {
        ref: Ge,
        className: ae()("AchievementCabinetView", {
          SheetOpen: Ee && null !== eQ
        }),
        children: [(0, Ae.jsx)(Xe, {
          snapshot: Qe,
          sets: ge,
          onPick: ee => {
            var Qe, je, le;
            const Me = Ie.find((Qe => Qe.set.scope === ee)).badges,
              ae = null !== (Qe = (0, oe.p)(Me)) && void 0 !== Qe ? Qe : null === (je = Me[0]) || void 0 === je ? void 0 : je.key;
            ae && (me(ae), xe(null)), Ve(!1), null === (le = pe.current.get(ee)) || void 0 === le || le.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          },
          onCreatorGames: () => {
            var ee;
            Ve(!1), null === (ee = ce.current) || void 0 === ee || ee.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }
        }), (0, Ae.jsxs)("div", {
          className: "AchievementCabinetPanes",
          children: [(0, Ae.jsxs)("div", {
            ...ye.off(),
            ref: Se,
            className: "AchievementCabinetShelvesColumn",
            children: [ze && jQ, (0, Ae.jsxs)("div", {
              ref: ve,
              className: ae()("AchievementCabinetShelves", {
                MoreBelow: Te
              }),
              children: [!ze && jQ, Ie.map((ee => {
                let {
                  set: le,
                  badges: Me,
                  mastered: ae,
                  retiresAtMs: Re
                } = ee;
                const ne = (0, ke.n)(Qe, le.scope),
                  re = null === Re || ae ? null : (0, Ue.b)(Re, Fe);
                return (0, Ae.jsxs)("section", {
                  ref: ee => {
                    ee ? pe.current.set(le.scope, ee) : pe.current.delete(le.scope)
                  },
                  className: "AchievementCabinetShelf",
                  children: [(0, Ae.jsxs)("div", {
                    className: "AchievementCabinetShelfLabel",
                    children: [ae && (0, Ae.jsx)(Ye.e, {
                      name: "crown"
                    }), (0, Ae.jsx)("span", {
                      children: (0, ie.v)(fe, le.scope)
                    }), ne > 0 && (0, Ae.jsx)("span", {
                      className: "AchievementCabinetShelfSecrets",
                      children: 1 === ne ? fe("achievements:secretsEarnedOne") : fe("achievements:secretsEarnedMany", {
                        count: ne.toLocaleString(Ne.code)
                      })
                    }), re && (0, Ae.jsx)("span", {
                      className: "AchievementCabinetShelfEndsIn",
                      children: (0, ie.n)(fe, Ne.code, re)
                    })]
                  }), (0, Ae.jsx)("div", {
                    className: "AchievementCabinetShelfItems",
                    children: Me.map((ee => {
                      const Qe = (0, Ue.c)(ee, Fe);
                      return (0, Ae.jsx)(we, {
                        badge: ee,
                        rarities: je.rarities,
                        picked: ee === eQ,
                        onPick: Qe => {
                          QQ(ee.key, Qe)
                        },
                        dragProps: ye.shelfBadge(ee),
                        endsIn: null === Qe || Qe === Re ? null : (0, Ue.b)(Qe, Fe)
                      }, ee.key)
                    }))
                  })]
                }, le.scope)
              })), Le.length > 0 && (0, Ae.jsx)(be, {
                groups: Le,
                rarities: je.rarities,
                picked: eQ,
                onPick: QQ,
                dragProps: ye.shelfBadge
              }), (0, Ae.jsx)("div", {
                ref: ce,
                children: (0, Ae.jsx)(de.d, {
                  snapshot: Qe
                })
              }), (0, Ae.jsx)("div", {
                className: "AchievementCabinetSheetSpace"
              })]
            })]
          }), eQ && (0, Ae.jsx)(Ce, {
            badge: eQ,
            snapshot: Qe,
            context: je,
            shownKey: (null === Oe || void 0 === Oe ? void 0 : Oe.badgeKey) === eQ.key ? Oe.tierKey : null,
            onShowTier: ee => {
              xe({
                badgeKey: eQ.key,
                tierKey: ee
              })
            },
            onClose: () => {
              Ve(!1)
            },
            nowMs: Fe
          }, eQ.key)]
        })]
      })
    }
  },
  45395: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Ke,
      d: () => oe,
      e: () => re
    });
    var le = je(69),
      Me = je(1412),
      ae = je(1768),
      Re = je(45383),
      ne = je(39898),
      Ye = je(1515);

    function re(ee) {
      const [Qe, je] = (0, le.useState)(null), [Me, ae] = (0, le.useState)(null);
      return {
        claiming: Qe === ee,
        failed: Me === ee,
        send: Qe => {
          je(ee), ae(null), Qe().catch((Qe => {
            console.warn("Couldn't claim achievements", Qe), ae(ee)
          })).finally((() => {
            je((Qe => Qe === ee ? null : Qe))
          }))
        }
      }
    }

    function oe(ee) {
      let {
        badge: Qe,
        claims: je,
        className: le,
        failedClassName: oe
      } = ee;
      const {
        t: Ke,
        selectedLanguage: ie
      } = (0, Me.F)(), Ae = re(Qe.key), we = (0, Re.k)(Qe);
      return we ? we.here ? (0, Ye.jsxs)(Ye.Fragment, {
        children: [(0, Ye.jsx)(ae.t, {
          className: le,
          disabled: Ae.claiming,
          onClick: () => {
            Ae.send((() => je.claim(we.keys)))
          },
          children: [Ke("achievements:claim"), ...(0, ne.M)(Ke, ie.code, we.xp, we.rewards)].join(" \xb7 ")
        }), Ae.failed && (0, Ye.jsx)("span", {
          className: oe,
          children: Ke("achievements:claimFailed")
        })]
      }) : (0, Ye.jsx)(ae.t, {
        className: le,
        disabled: !0,
        children: Ke("achievements:claimIn", {
          game: (0, ne.v)(Ke, Qe.face.scope)
        })
      }) : null
    }

    function Ke(ee) {
      let {
        snapshot: Qe,
        claims: je,
        className: le,
        failedClassName: Re
      } = ee;
      const {
        t: ne,
        selectedLanguage: oe
      } = (0, Me.F)(), Ke = re("all"), ie = Qe.claimable.length;
      return 0 === ie ? null : (0, Ye.jsxs)(Ye.Fragment, {
        children: [(0, Ye.jsx)(ae.t, {
          className: le,
          disabled: Ke.claiming,
          analyticsClick: {
            id: "achievements.claim_all",
            value: String(ie)
          },
          onClick: () => {
            Ke.send(je.claimAll)
          },
          children: ne("achievements:claimAll", {
            count: ie.toLocaleString(oe.code)
          })
        }), Ke.failed && (0, Ye.jsx)("span", {
          className: Re,
          children: ne("achievements:claimFailed")
        })]
      })
    }
  },
  45436: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => Ae,
      h: () => Ke
    });
    je(45444);
    var le = je(1315),
      Me = je.n(le),
      ae = je(1412),
      Re = je(39885),
      ne = je(45424),
      Ye = je(39898),
      re = je(45452),
      oe = je(1515);

    function Ke() {
      const {
        t: ee
      } = (0, ae.F)();
      return (0, oe.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: ee("achievements:unverifiedHint"),
        children: ee("achievements:unverified")
      })
    }

    function ie(ee) {
      let {
        snapshot: Qe
      } = ee;
      const {
        t: je,
        selectedLanguage: le
      } = (0, ae.F)(), Re = le.code, ne = (0, re.f)(Qe);
      return (0, oe.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, oe.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === ne.length ? je("achievements:creatorGamesEmpty") : je("achievements:creatorGamesNotice")
        }), ne.map((ee => (0, oe.jsxs)("section", {
          className: Me()("AchievementCreatorGame", {
            Current: ee.current
          }),
          children: [(0, oe.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, oe.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: ee.name
            }), (0, oe.jsx)(Ke, {}), (0, oe.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === ee.total ? je("achievements:creatorUnlockedCount", {
                count: ee.unlocked.toLocaleString(Re)
              }) : je("achievements:unlockedCount", {
                unlocked: ee.unlocked.toLocaleString(Re),
                total: ee.total.toLocaleString(Re)
              })
            })]
          }), ee.achievements.map((ee => (0, oe.jsx)(we, {
            view: ee
          }, ee.key)))]
        }, ee.scope)))]
      })
    }

    function Ae(ee) {
      let {
        snapshot: Qe
      } = ee;
      const {
        t: je
      } = (0, ae.F)();
      return 0 === (0, re.f)(Qe).length ? null : (0, oe.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, oe.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: je("achievements:creatorGames")
        }), (0, oe.jsx)(ie, {
          snapshot: Qe
        })]
      })
    }

    function we(ee) {
      let {
        view: Qe
      } = ee;
      const {
        t: je,
        selectedLanguage: le
      } = (0, ae.F)(), re = null === Qe.unlockedAt;
      return (0, oe.jsxs)("div", {
        className: Me()("AchievementRow", {
          Locked: re
        }),
        children: [(0, oe.jsx)(Re.d, {
          className: "AchievementRowIcon",
          scope: Qe.scope,
          id: Qe.id,
          locked: re
        }), (0, oe.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, oe.jsx)("span", {
            className: "AchievementRowTitle",
            children: Qe.title
          }), (0, oe.jsx)("span", {
            className: "AchievementRowDescription",
            children: Qe.description
          }), (0, oe.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [Qe.progress && (0, oe.jsx)(ne.b, {
              value: Qe.progress.value,
              target: Qe.progress.target
            }), null !== Qe.unlockedAt && (0, oe.jsx)("span", {
              children: je("achievements:unlockedOn", {
                date: (0, Ye.d)(le.code, Qe.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  45458: (ee, Qe, je) => {
    je.d(Qe, {
      d: () => oe
    });
    var le = je(1315),
      Me = je.n(le),
      ae = je(39922),
      Re = je(1412),
      ne = je(1676),
      Ye = je(39898),
      re = je(1515);

    function oe(ee) {
      let {
        level: Qe,
        totalXp: je,
        wide: le = !1
      } = ee;
      const {
        t: oe,
        selectedLanguage: Ke
      } = (0, Re.F)();
      if (!ae.c) return null;
      const ie = Ke.code,
        Ae = (0, Ye.S)(oe, ie, Qe);
      let we;
      return le ? we = Ae : void 0 !== je && (we = oe("achievements:xp", {
        xp: je.toLocaleString(ie)
      })), (0, re.jsxs)("div", {
        className: Me()("AchievementLevelChip", {
          Wide: le
        }),
        title: Ae,
        children: [(0, re.jsxs)("span", {
          className: "AchievementLevelChipBadge",
          style: {
            color: (0, ae.f)(Qe.level)
          },
          children: [(0, re.jsx)(ne.e, {
            name: "trophy"
          }), oe("achievements:accountLevel", {
            level: Qe.level.toLocaleString(ie)
          })]
        }), (le || void 0 !== we) && (0, re.jsxs)("span", {
          className: "AchievementLevelChipBody",
          children: [le && (0, re.jsx)("span", {
            className: "AchievementLevelChipBar",
            children: (0, re.jsx)("span", {
              className: "AchievementLevelChipFill",
              style: {
                width: 100 * Qe.xpIntoLevel / Qe.xpForNextLevel + "%"
              }
            })
          }), void 0 !== we && (0, re.jsx)("span", {
            className: "AchievementLevelChipText",
            children: we
          })]
        })]
      })
    }
  },
  45466: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Ye
    });
    const le = 64;
    var Me = je(1837),
      ae = je(1336),
      Re = je(4735),
      ne = je(39909);
    async function Ye(ee) {
      const Qe = await ae.userContextManager.getCurrentUserContext(),
        je = [];
      try {
        for (let ae = 0; ae < ee.length; ae += le) {
          const ne = {
              achKeys: ee.slice(ae, ae + le)
            },
            Ye = await Me.b.makeSocialApiRequest("/social/claim-achievements", Qe, ne, {
              retries: 0
            });
          if (je.push(...Ye.achClaimed), Ye.achPass) {
            const {
              achPassSeasonId: ee,
              achPassXp: je,
              achPassGainedXp: le
            } = Ye.achPass;
            Re.d.noteClaimedXp(Qe, ee, je, le)
          }
        }
      } finally {
        (0, ne.d)()
      }
      return je
    }
  },
  45416: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Ke,
      c: () => oe
    });
    var le = je(69),
      Me = je(1837),
      ae = je(1336),
      Re = je(39909);
    let ne = 0;
    const Ye = new Set;

    function re(ee) {
      ne = ee;
      for (const Qe of Ye) Qe()
    }

    function oe() {
      const [ee, Qe] = (0, le.useState)(ne > 0);
      return (0, le.useEffect)((() => {
        const ee = () => {
          Qe(ne > 0)
        };
        return ee(), Ye.add(ee), () => {
          Ye.delete(ee)
        }
      }), []), ee
    }
    async function Ke(ee) {
      re(ne + 1);
      try {
        const Qe = {
            achKeys: [...ee]
          },
          je = await Me.b.makeSocialApiRequest("/social/set-achievement-showcase", await ae.userContextManager.getCurrentUserContext(), Qe, {
            retries: 0
          });
        return (0, Re.d)(), je.achShowcase
      } finally {
        re(ne - 1)
      }
    }
  },
  45452: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => Re,
      f: () => ae
    });
    var le = je(4056);

    function Me(ee, Qe) {
      let je = 0;
      for (const ae in ee.unlocks) {
        var Me;
        (null === (Me = (0, le.j)(ae)) || void 0 === Me ? void 0 : Me.scope) === Qe && je++
      }
      return je
    }

    function ae(ee) {
      const {
        creatorSet: Qe
      } = ee, je = [];
      if (Qe) {
        const {
          scope: ae,
          name: Re
        } = Qe.game, ne = Qe.achievements.map((Qe => {
          const je = (0, le.g)(ae, Qe.id),
            Me = Object.hasOwn(ee.unlocks, je) ? ee.unlocks[je] : null,
            Re = Object.hasOwn(ee.counters, je) ? ee.counters[je] : 0;
          return {
            key: je,
            scope: ae,
            id: Qe.id,
            title: Qe.title,
            description: Qe.description,
            unlockedAt: Me,
            progress: null === Me && void 0 !== Qe.target ? {
              value: Math.min(Re, Qe.target),
              target: Qe.target
            } : null
          }
        }));
        je.push({
          scope: ae,
          name: Re,
          current: !0,
          unlocked: Me(ee, ae),
          total: ne.length,
          achievements: [...ne.filter((ee => null !== ee.unlockedAt)), ...ne.filter((ee => null === ee.unlockedAt))]
        })
      }
      for (const le of ee.creatorGames) le.scope !== (null === Qe || void 0 === Qe ? void 0 : Qe.game.scope) && je.push({
        scope: le.scope,
        name: le.name,
        current: !1,
        unlocked: Me(ee, le.scope),
        total: null,
        achievements: []
      });
      return je
    }

    function Re(ee, Qe) {
      const je = (0, le.j)(Qe);
      if (!je || !(0, le.i)(je.scope)) return null;
      const [Me] = ae(ee), Re = null !== Me && void 0 !== Me && Me.current && Me.scope === je.scope ? Me.achievements.find((ee => ee.key === Qe)) : void 0;
      return Re ? {
        ...Re,
        gameName: Me.name
      } : null
    }
  },
  45405: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => oe,
      e: () => Ye
    });
    var le = je(69),
      Me = je(1837),
      ae = je(1333);
    const Re = 6e4;
    let ne = null;

    function Ye() {
      const {
        userContext: ee,
        isUserContextUpdating: Qe
      } = (0, ae.c)(), [je, Ye] = (0, le.useState)(null);
      return (0, le.useEffect)((() => {
        if (Qe) return;
        let je = !0;
        return Ye(null),
          function(ee, Qe) {
            var je;
            if ((null === (je = ne) || void 0 === je ? void 0 : je.userContext) === ee && Qe - ne.requestedAtMs < Re) return ne.response;
            const le = Me.b.makeSocialApiRequest("/social/get-friends-achievements", ee, {}),
              ae = {
                userContext: ee,
                response: le,
                requestedAtMs: Qe
              };
            return ne = ae, le.catch((() => {
              ne === ae && (ne = null)
            })), le
          }(ee, Date.now()).then((ee => {
            je && null !== ee.achHeld && Ye(ee)
          })).catch((ee => {
            console.error("Failed to load friends' achievements", ee)
          })), () => {
            je = !1
          }
      }), [Qe, ee]), je
    }
    let re = null;

    function oe(ee, Qe) {
      if (re) return re(Qe);
      const je = {
        achKey: Qe
      };
      return Me.b.makeSocialApiRequest("/social/get-achievement-friends", ee, je).then((ee => ee.achFriends))
    }
  },
  45460: (ee, Qe, je) => {
    je.d(Qe, {
      b: () => re,
      e: () => oe,
      f: () => Ke
    });
    var le = je(69),
      Me = je(39888),
      ae = je(45343),
      Re = je(45466),
      ne = je(45416),
      Ye = je(45391);
    const re = {
        saveShowcase: ne.b,
        claim: Re.b
      },
      oe = {
        achAll: !0
      };

    function Ke(ee, Qe) {
      const [je, Re] = (0, le.useState)(null), ne = (0, le.useRef)(ee);
      (0, le.useEffect)((() => {
        ne.current = ee
      }), [ee]);
      const re = (0, le.useMemo)((() => {
        var Qe;
        if (null === ee || void 0 === ee || !ee.achView || !ee.achAll) return null;
        const le = (null === je || void 0 === je ? void 0 : je.over) === ee ? je : null,
          Re = null === (Qe = ee.achOwnClaimable) || void 0 === Qe ? void 0 : Qe.filter((ee => !(null !== le && void 0 !== le && le.claimed.includes(ee))));
        let ne;
        if (Re && ee.achOwnAll) ne = function(ee, Qe, je) {
          var le;
          const Me = {
            ...Qe.achClaims
          };
          for (const ae of Object.keys(Qe.achUnlocks)) Object.hasOwn(Me, ae) || je.includes(ae) || (Me[ae] = 0);
          return (0, ae.b)({
            hasRecord: (null !== (le = ee.achView.achXp) && void 0 !== le ? le : 0) > 0 || Object.keys(Qe.achUnlocks).length > 0,
            releasedScopes: ee.achReleasedScopes,
            scopes: [],
            rewardScopes: [],
            unlocks: Qe.achUnlocks,
            claims: Me,
            counters: Qe.achCounters,
            showcase: ee.achView.achShowcase,
            creatorGames: [],
            creatorSet: null,
            companions: {}
          })
        }(ee, ee.achOwnAll, Re);
        else {
          const Qe = (0, Ye.b)(ee.achView, ee.achAll, ee.achReleasedScopes);
          ne = Re ? function(ee, Qe) {
            const je = {
              ...ee.claims
            };
            for (const Me of Qe) delete je[Me];
            const le = Qe.filter((ee => Me.d.isClaimableIn(ee, [])));
            return {
              ...ee,
              hasRecord: ee.xp > 0 || Object.keys(ee.unlocks).length > 0,
              claims: je,
              unclaimed: Qe,
              claimable: le
            }
          }(Qe, Re) : Qe
        }
        return null !== le && void 0 !== le && le.showcase ? {
          ...ne,
          showcase: le.showcase
        } : ne
      }), [ee, je]);
      if (!Qe) return {
        snapshot: re,
        saveShowcase: null,
        claims: null
      };
      const oe = ee => {
          const Qe = ne.current;
          Qe && Re((je => ee((null === je || void 0 === je ? void 0 : je.over) === Qe ? je : {
            over: Qe,
            showcase: null,
            claimed: []
          })))
        },
        Ke = async ee => {
          if (ee.length > 0) {
            const je = await Qe.claim(ee);
            oe((ee => ({
              ...ee,
              claimed: [...ee.claimed, ...je]
            })))
          }
        };
      return {
        snapshot: re,
        saveShowcase: async ee => {
          const je = await Qe.saveShowcase(ee);
          oe((ee => ({
            ...ee,
            showcase: je
          })))
        },
        claims: {
          claim: Ke,
          claimAll: () => {
            var ee;
            return Ke(null !== (ee = null === re || void 0 === re ? void 0 : re.claimable) && void 0 !== ee ? ee : [])
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);