export const id = 352;
export const ids = [352];
export const modules = {
  45267: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Ee
    });
    var Xk = Ck(62),
      Sk = Ck(83),
      Tk = Ck(1363),
      wk = Ck.n(Tk),
      ik = Ck(4981),
      Gk = Ck(42773),
      Vk = Ck(1510),
      Yk = Ck(39885),
      dk = Ck(2409),
      uk = Ck(45272),
      Kk = Ck(45195),
      Qk = Ck(2007),
      Jk = Ck(1884),
      Pk = Ck(1917),
      xk = Ck(45280),
      ck = Ck(45184),
      Ak = Ck(413),
      yk = Ck(145);
    const Uk = 5;

    function Rk(kk, ek) {
      return null !== ek && kk.achName.toLowerCase() === ek.toLowerCase()
    }
    var lk = Ck(6188),
      pk = Ck(5539),
      nk = Ck(1414),
      fk = Ck(2278),
      Zk = Ck(45283),
      ak = Ck(1402);

    function qk(kk) {
      let {
        friends: ek,
        achievementKey: Ck,
        companion: Sk
      } = kk;
      const {
        t: Tk,
        selectedLanguage: ik
      } = (0, Vk.D)(), {
        userContext: Gk
      } = (0, nk.b)(), [Yk, dk] = (0, Xk.useState)(null), [uk, Kk] = (0, Xk.useState)(null), Qk = (0, Xk.useRef)(!0);
      (0, Xk.useEffect)((() => (Qk.current = !0, () => {
        Qk.current = !1
      })), []);
      const Jk = function(kk, ek, Ck) {
        const Xk = (0, yk.e)(kk.achHeld, ek);
        if (!Xk) return null;
        const Sk = Xk.achNamed.map((ek => kk.achFriends[ek]));
        null !== Xk.achWith && (Sk.push(kk.achFriends[Xk.achWith]), Sk.sort(((kk, ek) => kk.achName.localeCompare(ek.achName))));
        const Tk = kk => Rk(kk, Ck),
          wk = Sk.some(Tk),
          ik = wk ? Xk.achCount - 1 : Xk.achCount;
        return 0 === ik ? null : {
          count: ik,
          named: Sk.filter((kk => !Tk(kk))).slice(0, Uk),
          others: wk
        }
      }(ek, Ck, Sk);
      if (!Jk) return null;
      const xk = (null === Yk || void 0 === Yk ? void 0 : Yk.key) === Ck ? function(kk, ek) {
          return kk.filter((kk => !Rk(kk, ek)))
        }(Yk.friends, Sk) : null,
        ck = xk && xk.length > 0 ? xk : null,
        Ak = null !== ck && void 0 !== ck ? ck : Jk.named,
        lk = ck ? 0 : Jk.count - Jk.named.length,
        pk = ck ? ck.length : Jk.count;
      return (0, ak.jsxs)("div", {
        className: "AchievementFriendsLine",
        children: [(0, ak.jsxs)("span", {
          className: "AchievementFriendsLineCount",
          children: [(0, ak.jsx)(Pk.c, {
            name: "user-group"
          }), bk(Tk, pk.toLocaleString(ik.code), 1 === pk, Jk.others)]
        }), Ak.length > 0 && (0, ak.jsxs)("span", {
          className: wk()("AchievementFriendsLineNames", {
            AchievementFriendsLineEveryone: null !== ck
          }),
          children: [Ak.map((kk => (0, ak.jsx)(rk, {
            friend: kk
          }, kk.achName))), lk > 0 && (0, ak.jsx)("button", {
            type: "button",
            className: "AchievementFriendsLineMore",
            disabled: uk === Ck,
            onClick: () => {
              if (uk === Ck) return;
              const kk = Ck;
              Kk(kk), (0, Zk.c)(Gk, kk).then((ek => {
                Qk.current && ek && ek.length > 0 && dk({
                  key: kk,
                  friends: ek
                })
              })).catch((kk => {
                console.error("Failed to load an achievement's friends", kk), Qk.current && fk.i.showMessage({
                  translationKey: "achievements:friendsMoreFailed"
                })
              })).finally((() => {
                Qk.current && Kk((ek => ek === kk ? null : ek))
              }))
            },
            children: Tk("achievements:friendsMore", {
              count: lk.toLocaleString(ik.code)
            })
          })]
        })]
      })
    }

    function bk(kk, ek, Ck, Xk) {
      return Xk ? Ck ? kk("achievements:otherFriendsHaveOne") : kk("achievements:otherFriendsHaveMany", {
        count: ek
      }) : Ck ? kk("achievements:friendsHaveOne") : kk("achievements:friendsHaveMany", {
        count: ek
      })
    }

    function rk(kk) {
      let {
        friend: ek
      } = kk;
      const Ck = (0, Xk.useRef)(null);
      return (0, Xk.useEffect)((() => () => {
        pk.e.release(Ck)
      }), []), (0, ak.jsx)("button", {
        ref: Ck,
        type: "button",
        className: "AchievementFriendName",
        [pk.g]: !0,
        onClick: () => {
          const kk = (0, lk.d)(ek.achName);
          pk.e.toggle(Ck, {
            playerSocialPreview: null !== kk && void 0 !== kk ? kk : Mk(ek),
            isFriend: !0,
            showLocation: void 0 !== kk,
            anchor: Ck.current
          })
        },
        children: ek.achName
      })
    }

    function Mk(kk) {
      return {
        isError: !1,
        name: kk.achName,
        urlId: kk.achUrlId,
        ranks: [],
        cosmetics: {},
        nameColour: Ak.d,
        location: {
          status: "offline"
        }
      }
    }
    var jk = Ck(42737),
      Lk = Ck(45188),
      zk = Ck(45255),
      hk = Ck(45172),
      Dk = Ck(45210),
      Ek = Ck(42769),
      sk = Ck(1579);

    function Ik(kk) {
      let {
        badge: ek,
        snapshot: Ck,
        context: Sk,
        shownKey: Tk,
        onShowTier: ik,
        onClose: Gk,
        nowMs: Yk
      } = kk;
      const {
        t: uk,
        selectedLanguage: Jk
      } = (0, Vk.D)(), Ak = (0, Kk.A)(ek, Tk), yk = (0, Kk.y)(ek, Ak), Uk = null === Ak.unlockedAt, Rk = (0, Ek.n)(uk, Ak), lk = Uk ? Ak : ek.next, pk = null === lk || null === lk.countsIn || lk.hidden ? null : (0, Ek.j)(uk, lk.countsIn, lk.scope, lk.countsInMaxPerMinute), nk = Sk.rarities.get(Ak.key), fk = Uk || Ak.toClaim ? (0, Ek.M)(uk, Jk.code, Ak.xp) : null, Zk = (0, Lk.l)(uk, Jk.code, Ak, Yk), bk = (0, Xk.useRef)(null), rk = (0, Xk.useRef)(null), {
        after: Mk
      } = (0, dk.e)(bk, "y", Ak.key), zk = (0, Xk.useRef)(!0);
      return (0, Xk.useEffect)((() => {
        var kk;
        null === Tk || zk.current || (null === (kk = rk.current) || void 0 === kk || kk.focus());
        zk.current = !1
      }), [Tk]), (0, ak.jsxs)(sk.e, {
        level: 3,
        size: "medium",
        surface: "panel",
        ref: bk,
        className: wk()("AchievementCabinetDetail", (0, ck.f)(Ak.difficulty), {
          MoreBelow: Mk
        }),
        children: [(0, ak.jsx)(Qk.S, {
          className: "AchievementCabinetDetailClose",
          ariaLabel: uk("notifications:close"),
          onClick: Gk,
          children: (0, ak.jsx)(Pk.c, {
            name: "xmark"
          })
        }), (0, ak.jsxs)("div", {
          ref: rk,
          className: "AchievementCabinetDetailHead",
          tabIndex: -1,
          children: [(0, ak.jsx)(jk.c, {
            className: "AchievementCabinetDetailIcon",
            scope: Ak.scope,
            id: Ak.id,
            locked: Uk,
            hidden: Ak.hidden
          }), (0, ak.jsxs)("div", {
            className: "AchievementCabinetDetailHeading",
            children: [(0, ak.jsx)("span", {
              className: "AchievementCabinetDetailTitle",
              children: (0, Ek.C)(uk, Ak)
            }), (0, ak.jsxs)("span", {
              className: "AchievementCabinetDetailSub",
              children: [(0, ak.jsx)("span", {
                children: (0, Ek.x)(uk, Ak.scope)
              }), Ak.tier && (0, ak.jsx)("span", {
                children: (0, Ek.A)(uk, Ak.tier)
              }), (0, ak.jsx)(ck.e, {
                difficulty: Ak.difficulty
              }), null !== fk && (0, ak.jsx)("span", {
                children: fk
              }), Ak.toClaim && (0, ak.jsx)("span", {
                className: "AchievementCabinetDetailClaimTag",
                children: uk("achievements:toClaimTag")
              }), null !== Zk && (0, ak.jsx)("span", {
                children: Zk
              })]
            })]
          })]
        }), (Rk || null !== pk) && (0, ak.jsxs)("p", {
          className: "AchievementCabinetDetailDescription",
          children: [Rk, null !== pk && (0, ak.jsx)(Hk, {
            text: pk
          })]
        }), (0, ak.jsx)(tk, {
          view: Ak
        }), nk && (0, ak.jsx)(Dk.b, {
          rarity: nk
        }), null !== Ak.companion && (0, ak.jsxs)("span", {
          className: "AchievementCabinetDetailCompanion",
          children: [(0, ak.jsx)(Pk.c, {
            name: "user-group"
          }), uk("achievements:earnedWith", {
            name: Ak.companion
          })]
        }), Sk.friends && (0, ak.jsx)(qk, {
          friends: Sk.friends,
          achievementKey: Ak.key,
          companion: Ak.companion
        }), (Sk.claims || Sk.saveShowcase) && (0, ak.jsxs)("div", {
          className: wk()("AchievementCabinetDetailActions", {
            Hidden: Uk
          }),
          children: [Sk.claims && (0, ak.jsx)(xk.c, {
            badge: ek,
            claims: Sk.claims,
            className: "AchievementCabinetDetailAction",
            failedClassName: "AchievementCabinetDetailActionFailed"
          }), null !== ek.face.unlockedAt && Sk.saveShowcase && (0, ak.jsx)(vk, {
            badge: ek,
            snapshot: Ck,
            save: Sk.saveShowcase
          })]
        }), yk.length > 0 && (0, ak.jsx)("ol", {
          className: "AchievementCabinetTiers",
          children: yk.map((kk => (0, ak.jsx)("li", {
            children: (0, ak.jsx)(Wk, {
              view: kk,
              next: kk === ek.next,
              onPick: () => {
                ik(kk.key)
              }
            })
          }, kk.key)))
        })]
      })
    }

    function tk(kk) {
      let {
        view: ek
      } = kk;
      const {
        t: Ck,
        selectedLanguage: Xk
      } = (0, Vk.D)();
      return null !== ek.unlockedAt ? (0, ak.jsx)("span", {
        className: "AchievementCabinetDetailDate",
        children: ek.undated ? Ck("achievements:earned") : Ck("achievements:unlockedOn", {
          date: (0, Ek.d)(Xk.code, ek.unlockedAt)
        })
      }) : ek.hidden ? (0, ak.jsx)("span", {
        className: "AchievementCabinetDetailSecret",
        children: Ck("achievements:secretProgress")
      }) : ek.progress && (0, ak.jsx)(hk.b, {
        value: ek.progress.value,
        target: ek.progress.target
      })
    }

    function Wk(kk) {
      let {
        view: ek,
        next: Ck,
        onPick: Xk
      } = kk;
      const {
        t: Sk,
        selectedLanguage: Tk
      } = (0, Vk.D)(), ik = null === ek.unlockedAt, Gk = ik ? (0, Ek.M)(Sk, Tk.code, ek.xp) : ek.undated ? Sk("achievements:earned") : (0, Ek.d)(Tk.code, ek.unlockedAt);
      return (0, ak.jsxs)("button", {
        type: "button",
        className: wk()("AchievementCabinetTier", (0, ck.f)(ek.difficulty), {
          Locked: ik,
          Next: Ck
        }),
        onClick: Xk,
        children: [(0, ak.jsx)(jk.c, {
          scope: ek.scope,
          id: ek.id,
          locked: ik,
          hidden: ek.hidden,
          lockBadge: !1
        }), (0, ak.jsxs)("span", {
          className: "AchievementCabinetTierBody",
          children: [(0, ak.jsxs)("span", {
            className: "AchievementCabinetTierTitle",
            children: [(0, ak.jsx)("span", {
              children: (0, Ek.C)(Sk, ek)
            }), (0, ak.jsxs)("span", {
              className: "AchievementCabinetTierMeta",
              children: [(0, ak.jsx)(ck.e, {
                difficulty: ek.difficulty
              }), null !== Gk && (0, ak.jsxs)("span", {
                children: [Gk, ek.toClaim && (0, ak.jsxs)(ak.Fragment, {
                  children: [" \xb7 ", (0, ak.jsx)("span", {
                    className: "AchievementCabinetTierClaim",
                    children: Sk("achievements:toClaimTag")
                  })]
                })]
              })]
            })]
          }), (0, ak.jsx)("span", {
            className: "AchievementCabinetTierDescription",
            children: (0, Ek.n)(Sk, ek)
          }), Ck && (0, ak.jsx)(tk, {
            view: ek
          })]
        })]
      })
    }

    function Hk(kk) {
      let {
        text: ek
      } = kk;
      return (0, ak.jsx)(Jk.g, {
        delayShow: 0,
        tapToggles: !0,
        edgeGap: 8,
        tooltipInner: (0, ak.jsx)("div", {
          className: "CircleInfoTooltip",
          children: ek
        }),
        children: (0, ak.jsx)("button", {
          type: "button",
          className: "AchievementCabinetDetailCountsIn",
          "aria-label": ek,
          children: (0, ak.jsx)(Pk.c, {
            name: "circle-question"
          })
        })
      })
    }

    function vk(kk) {
      let {
        badge: ek,
        snapshot: Ck,
        save: Sk
      } = kk;
      const {
        t: Tk
      } = (0, Vk.D)(), [wk, ik] = (0, Xk.useState)(!1), Yk = (0, zk.e)(), [dk, uk] = (0, Xk.useState)(null), xk = kk => (0, Kk.d)(ek, kk), ck = Ck.showcase.some(xk), Ak = !ck && Ck.showcase.length >= Gk.i;
      return (0, ak.jsxs)(ak.Fragment, {
        children: [(0, ak.jsx)(Jk.g, {
          tooltipInner: Tk("achievements:showcaseFull"),
          hideTooltip: !Ak,
          children: (0, ak.jsxs)(Qk._, {
            className: "AchievementCabinetDetailAction",
            active: ck,
            disabled: Ak || wk || Yk,
            onClick: () => {
              const kk = ek.face.key;
              ik(!0), uk(null), Sk(ck ? Ck.showcase.filter((kk => !xk(kk))) : [...Ck.showcase, kk]).catch((ek => {
                console.warn("Couldn't save the achievement showcase", ek), uk(kk)
              })).finally((() => {
                ik(!1)
              }))
            },
            children: [(0, ak.jsx)(Pk.c, {
              name: "star"
            }), Tk(ck ? "achievements:showcaseRemove" : "achievements:showcaseAdd")]
          })
        }), dk === ek.face.key && (0, ak.jsx)("span", {
          className: "AchievementCabinetDetailActionFailed",
          children: Tk("achievements:showcaseFailed")
        })]
      })
    }
    var mk = Ck(156);
    const Ok = (0, Xk.memo)((function(kk) {
      let {
        badge: ek,
        rarities: Ck,
        picked: Xk,
        onPick: Sk,
        dragProps: Tk,
        endsIn: ik = null,
        caption: Gk = null
      } = kk;
      const {
        t: Yk,
        selectedLanguage: dk
      } = (0, Vk.D)(), {
        face: uk
      } = ek, Qk = ek.tiers.length > 1, Jk = Ck.get(uk.key), Pk = (0, Kk.o)(ek), xk = null !== Pk, ck = [(0, Ek.C)(Yk, uk), ...Jk ? [(0, Ek.t)(Yk, dk.code, Jk)] : [], ...xk ? [Yk("achievements:toClaimTag")] : [], ...ik ? [(0, Ek.p)(Yk, dk.code, ik)] : [], ...null !== Gk ? [Gk] : []].join(" \xb7 ");
      return (0, ak.jsxs)("button", {
        ...Tk,
        type: "button",
        className: wk()("AchievementCabinetBadge", {
          Picked: Xk,
          ToClaim: xk
        }),
        "aria-pressed": Xk,
        title: ck,
        onClick: kk => {
          Sk(ek.key, kk.currentTarget)
        },
        children: [(0, ak.jsxs)("span", {
          className: "AchievementCabinetBadgeTile",
          children: [(0, ak.jsx)(jk.c, {
            scope: uk.scope,
            id: uk.id,
            locked: null === uk.unlockedAt,
            hidden: uk.hidden,
            lockBadge: !1
          }), Pk && (0, ak.jsx)("span", {
            className: wk()("AchievementCabinetBadgeClaim", {
              Here: Pk.here
            })
          }), ik && (0, ak.jsx)("span", {
            className: "AchievementCabinetBadgeEndsIn",
            children: (0, Ek.B)(Yk, dk.code, ik)
          }), Qk && (0, ak.jsx)("span", {
            className: "AchievementCabinetBadgeTiers",
            children: ek.tiers.map((kk => (0, ak.jsx)("span", {
              className: wk()("AchievementCabinetBadgeTier", {
                Earned: null !== kk.unlockedAt,
                ToClaim: kk.toClaim
              })
            }, kk.key)))
          })]
        }), null !== Gk && (0, ak.jsx)("span", {
          className: "AchievementCabinetBadgeCaption",
          children: Gk
        })]
      })
    }), gk);

    function gk(kk, ek) {
      let {
        endsIn: Ck = null,
        ...Xk
      } = kk, {
        endsIn: Sk = null,
        ...Tk
      } = ek;
      return (0, mk.cd)(Xk, Tk) && (0, mk.cd)(Ck, Sk)
    }
    var Nk = Ck(45202);

    function Bk(kk) {
      let {
        snapshot: ek,
        set: Ck,
        badges: Xk,
        summary: Sk,
        retiresAtMs: Tk,
        nowMs: ik,
        rarities: Gk,
        picked: Yk,
        onPick: dk,
        dragProps: uk,
        sectionRef: Kk
      } = kk;
      const {
        t: Qk,
        selectedLanguage: Jk
      } = (0, Vk.D)(), xk = Jk.code, ck = (0, Nk.s)(ek, Ck.scope), Ak = null === Tk || Sk.mastered ? null : (0, Lk.e)(Tk, ik), yk = Qk("achievements:toClaim", {
        count: Sk.toClaim.toLocaleString(xk)
      });
      return (0, ak.jsxs)("section", {
        ref: Kk,
        className: "AchievementCabinetShelf",
        children: [(0, ak.jsxs)("div", {
          className: "AchievementCabinetShelfLabel",
          children: [Sk.mastered && (0, ak.jsx)(Pk.c, {
            name: "crown"
          }), (0, ak.jsx)("span", {
            children: (0, Ek.x)(Qk, Ck.scope)
          }), ck > 0 && (0, ak.jsx)("span", {
            className: "AchievementCabinetShelfSecrets",
            children: 1 === ck ? Qk("achievements:secretsEarnedOne") : Qk("achievements:secretsEarnedMany", {
              count: ck.toLocaleString(xk)
            })
          }), Ak && (0, ak.jsx)("span", {
            className: "AchievementCabinetShelfEndsIn",
            children: (0, Ek.p)(Qk, xk, Ak)
          }), (0, ak.jsx)("span", {
            className: wk()("AchievementCabinetShelfCount", {
              Mastered: Sk.mastered
            }),
            children: Qk("achievements:unlockedCount", {
              unlocked: Sk.unlocked,
              total: Sk.total
            })
          }), Sk.toClaim > 0 && (0, ak.jsx)("span", {
            className: "AchievementCabinetShelfClaim",
            title: yk,
            "aria-label": yk,
            children: Sk.toClaim.toLocaleString(xk)
          })]
        }), (0, ak.jsx)(sk.e, {
          level: 3,
          surface: "panel",
          className: "AchievementCabinetShelfItems",
          children: Xk.map((kk => {
            const ek = (0, Lk.h)(kk, ik);
            return (0, ak.jsx)(Ok, {
              badge: kk,
              rarities: Gk,
              picked: kk === Yk,
              onPick: dk,
              dragProps: uk(kk),
              endsIn: null === ek || ek === Tk ? null : (0, Lk.e)(ek, ik)
            }, kk.key)
          }))
        })]
      })
    }

    function Fk(kk) {
      let {
        groups: ek,
        rarities: Ck,
        picked: Xk,
        onPick: Sk,
        dragProps: Tk
      } = kk;
      const {
        t: wk,
        selectedLanguage: ik
      } = (0, Vk.D)();
      return (0, ak.jsxs)("section", {
        className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
        children: [(0, ak.jsx)("div", {
          className: "AchievementCabinetShelfLabel",
          children: (0, ak.jsx)("span", {
            children: wk("achievements:limitedTime")
          })
        }), ek.map((kk => {
          var ek;
          let {
            set: Gk,
            badges: Vk
          } = kk;
          return (0, ak.jsxs)("div", {
            className: "AchievementCabinetLimitedTimeGroup",
            children: [Gk && (0, ak.jsx)("span", {
              className: "AchievementCabinetLimitedTimeGame",
              children: (0, Ek.x)(wk, Gk.scope)
            }), (0, ak.jsx)(sk.e, {
              level: 3,
              surface: "panel",
              className: "AchievementCabinetShelfItems",
              children: Vk.map((kk => {
                const ek = (0, Lk.o)(kk.face.definition);
                return (0, ak.jsx)(Ok, {
                  badge: kk,
                  rarities: Ck,
                  picked: kk === Xk,
                  onPick: Sk,
                  dragProps: Tk(kk),
                  caption: null === ek ? null : (0, Ek.h)(ik.code, ek)
                }, kk.key)
              }))
            })]
          }, null !== (ek = null === Gk || void 0 === Gk ? void 0 : Gk.scope) && void 0 !== ek ? ek : "")
        }))]
      })
    }
    var ke = Ck(45286),
      ee = Ck(39894);

    function Ce(kk) {
      let {
        tabs: ek,
        onPick: Ck
      } = kk;
      const Sk = (0, Xk.useRef)(null),
        Tk = ek.map((kk => kk.value)).join(),
        {
          before: ik,
          after: Gk
        } = (0, dk.e)(Sk, "x", Tk),
        Vk = (kk, ek) => {
          const Ck = Sk.current,
            Xk = kk * Ck.clientWidth * .75,
            Tk = (0, dk.d)(Ck, "x", Ck.scrollLeft + Xk),
            wk = kk < 0 ? Ck.firstElementChild : Ck.lastElementChild;
          (kk < 0 ? !Tk.before : !Tk.after) && wk instanceof HTMLElement && document.activeElement === ek && ek.matches(":focus-visible") && wk.focus({
            preventScroll: !0
          }), Ck.scrollBy({
            left: Xk,
            behavior: "smooth"
          })
        };
      return (0, ak.jsxs)("div", {
        className: "AchievementSetPickerFrame",
        children: [ik && (0, ak.jsx)(Xe, {
          direction: -1,
          onClick: Vk
        }), (0, ak.jsx)("div", {
          ref: Sk,
          className: wk()("AchievementSetPicker", {
            FadeBefore: ik,
            FadeAfter: Gk
          }),
          children: ek.map((kk => (0, ak.jsxs)("button", {
            type: "button",
            className: "AchievementSetPickerChip",
            onMouseDown: Qk.eb,
            onClick: () => {
              Ck(kk.value)
            },
            children: [(0, ak.jsx)(ee.d, {
              icon: kk.icon
            }), kk.label]
          }, kk.value)))
        }), Gk && (0, ak.jsx)(Xe, {
          direction: 1,
          onClick: Vk
        })]
      })
    }

    function Xe(kk) {
      let {
        direction: ek,
        onClick: Ck
      } = kk;
      const {
        t: Xk
      } = (0, Vk.D)();
      return (0, ak.jsx)("button", {
        type: "button",
        className: wk()("AchievementSetPickerArrow", ek < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
        "aria-label": Xk(ek < 0 ? "achievements:setsBack" : "achievements:setsMore"),
        "data-pad-ignore": !0,
        onClick: kk => {
          Ck(ek, kk.currentTarget)
        },
        children: (0, ak.jsx)(Pk.c, {
          name: ek < 0 ? "caret-left" : "caret-right"
        })
      })
    }
    var Se = Ck(45292);
    const oe = "Held";

    function Te(kk) {
      return kk.classList.contains(oe)
    }

    function we(kk) {
      kk.classList.remove(oe), kk.style.flexBasis = ""
    }

    function ie(kk, ek, Ck) {
      const Xk = function(kk, ek, Ck) {
        const Xk = kk.scrollHeight - ek.offsetHeight - Ck;
        return kk.scrollTop + kk.clientHeight - Xk
      }(kk, ek, Ck);
      return Xk <= 0 ? null : Math.max(0, Math.ceil(Xk - Ck))
    }

    function Ge(kk, ek) {
      null !== ek ? (kk.classList.add(oe), kk.style.flexBasis = `${ek}px`) : we(kk)
    }

    function Ve(kk, ek, Ck) {
      if (!Te(ek)) return;
      const Xk = ie(kk, ek, Ck);
      (null === Xk || Xk < ek.offsetHeight) && Ge(ek, Xk)
    }

    function Ye(kk, ek, Ck) {
      const Sk = (0, Xk.useRef)(null),
        Tk = (0, Xk.useCallback)((() => parseFloat(getComputedStyle(ek.current).rowGap) || 0), [ek]),
        wk = (0, Xk.useCallback)((() => {
          var ek, Ck, Xk;
          ek = kk.current, Ck = Sk.current, Xk = Tk(), Ck.offsetHeight > 0 && Ge(Ck, ie(ek, Ck, Xk))
        }), [kk, Tk]),
        ik = (0, Xk.useCallback)((() => {
          we(Sk.current)
        }), []),
        Gk = (0, Xk.useCallback)((() => {
          Te(Sk.current) && Ve(kk.current, Sk.current, Tk())
        }), [kk, Tk]);
      return (0, Xk.useEffect)((() => {
        const Xk = kk.current,
          wk = ek.current;
        if (null === Xk || null === wk) return;
        let ik = 0;
        const Gk = new ResizeObserver((() => {
          cancelAnimationFrame(ik), ik = requestAnimationFrame((() => {
            const kk = Sk.current;
            null !== kk && Te(kk) && (window.matchMedia(Ck).matches ? Ve(Xk, kk, Tk()) : we(kk))
          }))
        }));
        return Gk.observe(Xk), Gk.observe(wk), () => {
          Gk.disconnect(), cancelAnimationFrame(ik)
        }
      }), [kk, ek, Ck, Tk]), {
        spaceRef: Sk,
        closing: wk,
        release: ik,
        onShelvesScroll: Gk
      }
    }

    function de(kk, ek, Ck) {
      const Xk = [...kk];
      return Ck < Xk.length ? [Xk[ek], Xk[Ck]] = [Xk[Ck], Xk[ek]] : Xk.push(...Xk.splice(ek, 1)), Xk
    }

    function ue(kk, ek, Ck) {
      let Xk;
      if ("shelf" === ek.from) {
        if (null === ek.badge.face.unlockedAt || "off" === Ck) return null;
        Xk = function(kk, ek, Ck) {
          const Xk = kk.findIndex((kk => (0, Kk.d)(ek, kk))),
            Sk = [...kk];
          return -1 !== Xk ? (Sk[Xk] = ek.face.key, de(Sk, Xk, Ck)) : (Ck < Sk.length ? Sk[Ck] = ek.face.key : Sk.push(ek.face.key), Sk)
        }(kk, ek.badge, Ck)
      } else {
        if (ek.index < 0 || ek.index >= kk.length) return null;
        const {
          index: Sk
        } = ek;
        Xk = "off" === Ck ? kk.filter(((kk, ek) => ek !== Sk)) : de(kk, Sk, Ck)
      }
      return Xk.length === kk.length && Xk.every(((ek, Ck) => ek === kk[Ck])) || Xk.length > Gk.i ? null : Xk
    }
    const Ke = 400,
      Qe = 8,
      Je = 24,
      Pe = 48,
      xe = .84,
      ce = 50,
      Ae = "data-achievement-drop",
      ye = {
        phase: "idle"
      },
      Ue = {
        type: "none"
      };

    function Re(kk, ek) {
      return {
        state: kk,
        effect: ek
      }
    }

    function le(kk) {
      return Re(ye, "dragging" === kk.phase ? {
        type: "cancel"
      } : "pending" === kk.phase ? {
        type: "release"
      } : Ue)
    }

    function pe(kk, ek, Ck) {
      return Math.hypot(ek - kk.startX, Ck - kk.startY) > Qe
    }

    function ne(kk) {
      return String(kk)
    }
    var fe = Ck(13848);
    const Ze = 600,
      ae = 150;

    function qe(kk, ek) {
      var Ck, Xk, Sk;
      return "off" === (Sk = null === (Ck = document.elementFromPoint(kk, ek)) || void 0 === Ck || null === (Xk = Ck.closest(`[${Ae}]`)) || void 0 === Xk ? void 0 : Xk.getAttribute(Ae)) || "row" === Sk ? Sk : null !== Sk && void 0 !== Sk && /^\d+$/.test(Sk) ? Number(Sk) : null
    }

    function be(kk) {
      const ek = new AbortController;
      window.addEventListener("click", (Ck => {
        Ck.target instanceof Node && kk.contains(Ck.target) && (Ck.preventDefault(), Ck.stopPropagation()), ek.abort()
      }), {
        capture: !0,
        signal: ek.signal
      }), setTimeout((() => {
        ek.abort()
      }), Ze)
    }

    function re(kk, ek, Ck, Xk, Sk, Tk, wk) {
      let ik, Gk = ye,
        Vk = 0,
        Yk = 0,
        dk = null,
        uk = {
          x: kk.clientX,
          y: kk.clientY
        },
        Kk = !1,
        Qk = !1;
      const Jk = new AbortController,
        Pk = kk.target instanceof Node && kk.target !== ek ? kk.target : null;
      null === Pk || void 0 === Pk || Pk.addEventListener("touchmove", Sk, {
        passive: !1,
        signal: Jk.signal
      });
      const xk = () => {
          if (null === dk) return null;
          const kk = (ek = uk.x, Ck = uk.y, Xk = dk.height, {
            x: ek,
            y: Ck - Je - Xk / 2
          });
          var ek, Ck, Xk;
          dk.moveTo(kk.x, kk.y);
          const Sk = qe(kk.x, kk.y);
          return Qk = "number" === typeof Sk || "row" === Sk, "row" === Sk ? null : Sk
        },
        ck = (kk, ek) => {
          uk = {
            x: kk,
            y: ek
          }, Tk().over(Ck, xk())
        },
        Ak = kk => {
          const ek = kk - Yk;
          if (Yk = kk, Vk = requestAnimationFrame(Ak), null === Xk || !Kk || Qk) return;
          const Ck = Xk.getBoundingClientRect(),
            Sk = Xk.scrollTop;
          Xk.scrollTop += function(kk, ek, Ck, Xk) {
            const Sk = Math.min(Pe, (Ck - ek) / 3);
            if (Sk <= 0) return 0;
            const Tk = kk < ek + Sk ? -(ek + Sk - kk) : kk > Ck - Sk ? kk - (Ck - Sk) : 0;
            if (0 === Tk) return 0;
            const wk = Math.ceil(xe * Math.min(Xk, ce) * Math.min(1, Math.abs(Tk) / Sk));
            return Math.sign(Tk) * wk
          }(uk.y, Ck.top, Ck.bottom, ek), Xk.scrollTop !== Sk && ck(uk.x, uk.y)
        },
        yk = kk => {
          var Ck;
          clearTimeout(ik), cancelAnimationFrame(Vk), Jk.abort(), null === (Ck = dk) || void 0 === Ck || Ck.remove(), dk = null, kk && be(ek), wk()
        },
        Uk = kk => {
          switch (kk.type) {
            case "none":
              return;
            case "wait":
              return void(ik = setTimeout((() => {
                Rk({
                  type: "hold"
                })
              }), Ke));
            case "release":
              return void yk(!1);
            case "pickUp":
              return fe.h.play("badgePickedUp"), dk = function(kk) {
                var ek, Ck;
                const Xk = null !== (ek = kk.querySelector(".AchievementIcon")) && void 0 !== ek ? ek : kk,
                  Sk = document.createElement("div");
                Sk.className = "AchievementShowcaseTouchDragBadge", Sk.style.fontSize = getComputedStyle(kk).fontSize, Sk.append(Xk.cloneNode(!0)), (null !== (Ck = kk.closest(".AchievementCabinetView")) && void 0 !== Ck ? Ck : document.body).append(Sk);
                const Tk = Sk.getBoundingClientRect();
                return {
                  height: Tk.height,
                  moveTo: (kk, ek) => {
                    Sk.style.transform = `translate(${kk-Tk.left-Tk.width/2}px, ${ek-Tk.top-Tk.height/2}px)`
                  },
                  remove: () => {
                    Sk.remove()
                  }
                }
              }(ek), Tk().pickUp(Ck), ck(kk.x, kk.y), void(Vk = requestAnimationFrame((kk => {
                Yk = kk, Ak(kk)
              })));
            case "drag":
              return Kk = kk.moved, void ck(kk.x, kk.y);
            case "drop": {
              uk = {
                x: kk.x,
                y: kk.y
              };
              const ek = xk();
              return yk(!0), void Tk().drop(Ck, ek)
            }
            case "cancel":
              return yk(!0), void Tk().cancel();
            case "tap":
              return yk(!1), Tk().cancel(), ek.click(), void be(ek)
          }
        },
        Rk = kk => {
          const ek = function(kk, ek) {
            switch (ek.type) {
              case "press": {
                if ("idle" !== kk.phase) return Re(kk, Ue);
                const {
                  pointerId: Ck,
                  x: Xk,
                  y: Sk
                } = ek;
                return Re({
                  phase: "pending",
                  pointerId: Ck,
                  startX: Xk,
                  startY: Sk,
                  x: Xk,
                  y: Sk
                }, {
                  type: "wait"
                })
              }
              case "pointerDown":
                return "idle" === kk.phase || ek.pointerId === kk.pointerId ? Re(kk, Ue) : le(kk);
              case "move": {
                if ("idle" === kk.phase || ek.pointerId !== kk.pointerId) return Re(kk, Ue);
                const {
                  x: Ck,
                  y: Xk
                } = ek;
                if ("pending" === kk.phase) return pe(kk, Ck, Xk) ? le(kk) : Re({
                  ...kk,
                  x: Ck,
                  y: Xk
                }, Ue);
                const Sk = kk.moved || pe(kk, Ck, Xk);
                return Re({
                  ...kk,
                  moved: Sk
                }, {
                  type: "drag",
                  x: Ck,
                  y: Xk,
                  moved: Sk
                })
              }
              case "hold":
                return "pending" !== kk.phase ? Re(kk, Ue) : Re({
                  phase: "dragging",
                  pointerId: kk.pointerId,
                  startX: kk.startX,
                  startY: kk.startY,
                  moved: !1
                }, {
                  type: "pickUp",
                  x: kk.x,
                  y: kk.y
                });
              case "up":
                return "idle" === kk.phase || ek.pointerId !== kk.pointerId ? Re(kk, Ue) : "pending" === kk.phase ? Re(ye, {
                  type: "release"
                }) : Re(ye, kk.moved || pe(kk, ek.x, ek.y) ? {
                  type: "drop",
                  x: ek.x,
                  y: ek.y
                } : {
                  type: "tap"
                });
              case "cancel":
                return "idle" === kk.phase || void 0 !== ek.pointerId && ek.pointerId !== kk.pointerId ? Re(kk, Ue) : le(kk)
            }
          }(Gk, kk);
          Gk = ek.state, Uk(ek.effect)
        },
        {
          signal: lk
        } = Jk;
      return window.addEventListener("pointerdown", (kk => {
        Rk({
          type: "pointerDown",
          pointerId: kk.pointerId
        })
      }), {
        capture: !0,
        signal: lk
      }), window.addEventListener("pointermove", (kk => {
        Rk({
          type: "move",
          pointerId: kk.pointerId,
          x: kk.clientX,
          y: kk.clientY
        })
      }), {
        signal: lk
      }), window.addEventListener("pointerup", (kk => {
        Rk({
          type: "up",
          pointerId: kk.pointerId,
          x: kk.clientX,
          y: kk.clientY
        })
      }), {
        signal: lk
      }), window.addEventListener("pointercancel", (kk => {
        Rk({
          type: "cancel",
          pointerId: kk.pointerId
        })
      }), {
        signal: lk
      }), window.addEventListener("contextmenu", (kk => {
        kk.preventDefault()
      }), {
        capture: !0,
        signal: lk
      }), window.addEventListener("visibilitychange", (() => {
        document.hidden && Rk({
          type: "cancel"
        })
      }), {
        signal: lk
      }), window.addEventListener("blur", (() => {
        Rk({
          type: "cancel"
        })
      }), {
        signal: lk
      }), Rk({
        type: "press",
        pointerId: kk.pointerId,
        x: kk.clientX,
        y: kk.clientY
      }), {
        dispatch: Rk,
        dragging: () => "dragging" === Gk.phase
      }
    }

    function Me(kk, ek, Ck) {
      const [Sk, Tk] = (0, Xk.useState)(null), [wk, ik] = (0, Xk.useState)(null), [Gk, Vk] = (0, Xk.useState)((() => window.matchMedia("(pointer: fine)").matches)), Yk = (0, Xk.useRef)(void 0), dk = (0, Xk.useCallback)((() => {
        clearTimeout(Yk.current), Tk(null), ik(null)
      }), []), uk = function(kk, ek) {
        const Ck = (0, Xk.useRef)(ek);
        Ck.current = ek;
        const Sk = (0, Xk.useRef)(null),
          Tk = (0, Xk.useCallback)((() => {
            var kk;
            null === (kk = Sk.current) || void 0 === kk || kk.dispatch({
              type: "cancel"
            })
          }), []);
        (0, Xk.useEffect)((() => Tk), [Tk]);
        const wk = (0, Xk.useRef)({
          swiped: !1,
          lastScrollAt: -1 / 0
        });
        (0, Xk.useEffect)((() => {
          const ek = kk.current;
          if (null === ek) return;
          const Ck = new AbortController,
            {
              signal: Xk
            } = Ck;
          return ek.addEventListener("scroll", (() => {
            wk.current.lastScrollAt = performance.now()
          }), {
            passive: !0,
            signal: Xk
          }), ek.addEventListener("pointercancel", (() => {
            wk.current.swiped = !0
          }), {
            signal: Xk
          }), window.addEventListener("pointerup", (() => {
            wk.current.swiped = !1
          }), {
            signal: Xk
          }), () => {
            Ck.abort()
          }
        }), [kk]);
        const ik = (0, Xk.useCallback)((kk => {
            var ek;
            null !== (ek = Sk.current) && void 0 !== ek && ek.dragging() && kk.cancelable && kk.preventDefault()
          }), []),
          Gk = (0, Xk.useCallback)((kk => {
            null === kk || void 0 === kk || kk.addEventListener("touchmove", ik, {
              passive: !1
            })
          }), [ik]);
        return {
          press: (0, Xk.useCallback)(((ek, Xk, Tk) => {
            if (!ek.isPrimary || null !== Sk.current) return;
            if (wk.current.swiped && performance.now() - wk.current.lastScrollAt < ae) return;
            const Gk = re(ek, Xk, Tk, kk.current, ik, (() => Ck.current), (() => {
              Sk.current === Gk && (Sk.current = null)
            }));
            Sk.current = Gk
          }), [kk, ik]),
          cancel: Tk,
          scrollBlocker: Gk
        }
      }(Ck, {
        pickUp: Tk,
        over: (ek, Ck) => {
          ik(null !== Ck && null !== ue(kk, ek, Ck) ? Ck : null)
        },
        drop: (Ck, Xk) => {
          const Sk = null === Xk ? null : ue(kk, Ck, Xk);
          dk(), null !== Sk && (null === ek || void 0 === ek || ek(Sk))
        },
        cancel: dk
      }), Kk = kk.join("\n"), {
        cancel: Qk
      } = uk;
      (0, Xk.useEffect)((() => {
        Qk(), clearTimeout(Yk.current), Tk(null), ik(null)
      }), [Kk, Qk]);
      const Jk = ek => null === Sk ? null : ue(kk, Sk, ek),
        Pk = kk => ({
          [Ae]: ne(kk),
          onDragOver: ek => {
            ek.currentTarget.contains(ek.target) && (ek.stopPropagation(), null !== Jk(kk) ? (ek.preventDefault(), ek.dataTransfer.dropEffect = "move", ik(kk)) : ik(null))
          },
          onDragLeave: ek => {
            (function(kk) {
              const {
                relatedTarget: ek,
                currentTarget: Ck,
                clientX: Xk,
                clientY: Sk
              } = kk;
              if (ek instanceof Node) return !Ck.contains(ek);
              const Tk = Ck.getBoundingClientRect();
              return Xk < Tk.left || Xk >= Tk.right || Sk < Tk.top || Sk >= Tk.bottom
            })(ek) && ik((ek => ek === kk ? null : ek))
          },
          onDrop: Ck => {
            Ck.preventDefault(), Ck.stopPropagation();
            const Xk = Jk(kk);
            dk(), null !== Xk && (null === ek || void 0 === ek || ek(Xk))
          }
        }),
        {
          press: xk,
          scrollBlocker: ck
        } = uk,
        Ak = (0, Xk.useCallback)((kk => ({
          ref: ck,
          draggable: Gk,
          onPointerDown: ek => {
            Vk("mouse" === ek.pointerType), "mouse" !== ek.pointerType && xk(ek.nativeEvent, ek.currentTarget, kk)
          },
          onDragStart: ek => {
            ! function(kk) {
              kk.dataTransfer.effectAllowed = "move", kk.dataTransfer.setData("text/plain", "")
            }(ek), clearTimeout(Yk.current), Yk.current = setTimeout((() => {
              Tk(kk)
            }))
          },
          onDragEnd: dk
        })), [ck, Gk, xk, dk]),
        yk = (0, Xk.useMemo)((() => {
          const kk = new WeakMap;
          return ek => {
            let Ck = kk.get(ek);
            return void 0 === Ck && (Ck = Ak({
              from: "shelf",
              badge: ek
            }), kk.set(ek, Ck)), Ck
          }
        }), [Ak]);
      return {
        shelfBadge: kk => null !== ek && null !== kk.face.unlockedAt ? yk(kk) : void 0,
        slot: (kk, Ck) => ({
          props: null === ek ? {} : {
            ...Ck ? Ak({
              from: "showcase",
              index: kk
            }) : {},
            ...Pk(kk)
          },
          dragged: "showcase" === (null === Sk || void 0 === Sk ? void 0 : Sk.from) && Sk.index === kk,
          target: null !== Jk(kk),
          over: wk === kk
        }),
        row: () => null === ek ? {} : {
          [Ae]: ne("row"),
          onDragOver: kk => {
            kk.stopPropagation(), ik(null)
          },
          onDrop: kk => {
            kk.stopPropagation()
          }
        },
        off: () => null === ek ? {} : Pk("off")
      }
    }
    const je = "(max-width: 600px), (orientation: portrait) and (max-width: 700px)",
      Le = .6,
      ze = 120,
      he = "creatorGames";

    function De(kk, ek) {
      return ek.offsetHeight + (parseFloat(getComputedStyle(kk).rowGap) || 0)
    }

    function Ee(kk) {
      let {
        snapshot: ek,
        context: Ck,
        openOnKey: Tk = null,
        tabsInMenuBar: Qk
      } = kk;
      const {
        t: Jk
      } = (0, Vk.D)(), [Pk, xk] = (0, Xk.useState)(null), ck = (0, Xk.useRef)(null), Ak = (0, Xk.useRef)(null), yk = (0, Xk.useRef)(null), Uk = (0, Xk.useRef)(null), Rk = (0, Xk.useRef)(null), lk = (0, Xk.useRef)(null), pk = (0, Lk.q)(ek.shown.sets), nk = (0, Xk.useMemo)((() => (0, Kk.s)(ek, pk)), [ek, pk]), fk = nk.map((kk => kk.scope)).join(), Zk = void 0 === ek.otherPlayer || null !== Ck.saveShowcase, qk = function(kk, ek) {
        const [Ck, Sk] = (0, Xk.useState)(null), Tk = ek && !1 !== Ck, {
          cabinet: wk,
          column: ik,
          showcase: Gk,
          shelves: Vk
        } = kk;
        (0, Xk.useLayoutEffect)((() => {
          const kk = wk.current,
            ek = ik.current,
            Ck = Gk.current;
          if (null === kk || null === ek || null === Ck) return;
          const Xk = () => {
            const Xk = window.matchMedia(je).matches ? kk.clientHeight * Le : 0;
            Sk(ek.clientHeight - Xk - De(ek, Ck) >= ze)
          };
          Xk();
          const Tk = new ResizeObserver(Xk);
          return Tk.observe(ek), Tk.observe(Ck), () => {
            Tk.disconnect()
          }
        }), [wk, ik, Gk, Tk]);
        const Yk = (0, Xk.useRef)(null);
        return (0, Xk.useLayoutEffect)((() => {
          if (null === Ck) return;
          const kk = Yk.current;
          if (Yk.current = Tk, !1 !== kk || !Tk) return;
          const ek = ik.current,
            Xk = Gk.current,
            Sk = Vk.current,
            wk = null === Sk || void 0 === Sk ? void 0 : Sk.querySelector(".AchievementCabinetBadge.Picked");
          if (ek && Xk && Sk && wk) {
            const kk = wk.getBoundingClientRect(),
              Ck = Sk.getBoundingClientRect().top - kk.top;
            Ck > 0 && Ck < De(ek, Xk) + kk.height && (Sk.scrollTop -= Ck)
          }
        }), [ik, Gk, Vk, Tk, Ck]), Tk
      }({
        cabinet: Rk,
        column: yk,
        showcase: Uk,
        shelves: ck
      }, Zk && ek.showcase.length > 0), bk = (0, Xk.useMemo)((() => (0, Lk.j)(ek, pk)), [ek, pk]), {
        after: rk
      } = (0, dk.e)(ck, "y", `${fk}|${qk}|${bk.length>0}`), {
        saveShowcase: Mk
      } = Ck, hk = (0, zk.e)(), Dk = Me(ek.showcase, Mk && !hk ? kk => {
        Mk(kk).catch((kk => {
          console.warn("Couldn't save the achievement showcase", kk)
        }))
      } : null, ck), sk = (0, Xk.useMemo)((() => nk.map((kk => ({
        set: kk,
        badges: (0, Kk.z)(ek, kk, pk),
        summary: (0, Nk.w)(ek, kk, pk),
        retiresAtMs: (0, Lk.p)(kk)
      })))), [ek, nk, pk]), tk = (0, Xk.useMemo)((() => [...sk, ...bk].flatMap((kk => kk.badges))), [sk, bk]), [Wk] = (0, Xk.useState)((() => null !== Tk && (0, Kk.k)(tk, Tk) ? Tk : null)), [Hk, vk] = (0, Xk.useState)((() => {
        const kk = null === Wk ? null : (0, Kk.k)(tk, Wk);
        return null === Wk || null === kk || kk.face.key === Wk ? null : {
          badgeKey: kk.key,
          tierKey: Wk
        }
      })), [mk, Ok] = (0, Xk.useState)(null !== Wk), [gk, ee] = (0, Xk.useState)((() => ({
        withRecord: ek.hasRecord,
        key: null !== Wk && void 0 !== Wk ? Wk : (0, Kk.v)(ek, sk[0].badges)
      })));
      !gk.withRecord && ek.hasRecord && ee({
        withRecord: !0,
        key: null !== Wk && void 0 !== Wk ? Wk : (0, Kk.v)(ek, sk[0].badges)
      }), (0, Xk.useEffect)((() => {
        if (null === Wk) return;
        const kk = requestAnimationFrame((() => {
          var kk;
          const ek = null === (kk = ck.current) || void 0 === kk ? void 0 : kk.querySelector(".AchievementCabinetBadge.Picked");
          null === ek || void 0 === ek || ek.scrollIntoView({
            block: window.matchMedia(je).matches ? "start" : "nearest"
          })
        }));
        return () => {
          cancelAnimationFrame(kk)
        }
      }), []);
      const Xe = Ye(ck, Ak, je),
        oe = Xe.release,
        Te = null !== Pk && void 0 !== Pk ? Pk : gk.key,
        we = null === Te ? null : (0, Kk.k)(tk, Te),
        ie = (0, Xk.useCallback)(((kk, ek) => {
          oe(), xk(kk), vk(null), Ok(!0), null !== ek && window.matchMedia(je).matches && requestAnimationFrame((() => {
            ek.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }))
        }), [oe]),
        Ge = sk.map((kk => {
          let {
            set: ek,
            summary: Ck
          } = kk;
          return {
            value: ek.scope,
            icon: Ck.mastered ? "crown" : ek.scope === ik.ib ? "user" : "gamepad",
            label: (0, Ek.x)(Jk, ek.scope)
          }
        }));
      (0, Se.e)(ek).length > 0 && Ge.push({
        value: he,
        icon: "hammer",
        label: Jk("achievements:creatorGames")
      });
      const Ve = (0, uk.e)({
          pages: Ge.map((kk => kk.value)),
          bodyRef: ck,
          innerRef: Ak,
          tabsRef: lk,
          mountedCount: Ge.length,
          lastMounted: null
        }),
        de = kk => {
          if (kk !== he) {
            var ek, Ck;
            const Xk = sk.find((ek => ek.set.scope === kk)).badges,
              Sk = null !== (ek = (0, Kk.u)(Xk)) && void 0 !== ek ? ek : null === (Ck = Xk[0]) || void 0 === Ck ? void 0 : Ck.key;
            Sk && (xk(Sk), vk(null))
          }
          oe(), (0, Sk.flushSync)((() => {
            Ok(!1)
          })), Ve.jumpTo(kk)
        },
        ue = Zk && (0, ak.jsxs)("div", {
          ...Dk.row(),
          ref: Uk,
          className: "AchievementCabinetShowcase",
          children: [Array.from({
            length: Gk.i
          }, ((kk, Ck) => {
            const Xk = Ck < ek.showcase.length ? (0, Nk.i)(ek, ek.showcase[Ck]) : null,
              Sk = Dk.slot(Ck, null !== Xk),
              Tk = {
                ...Sk.props,
                className: wk()("AchievementCabinetShowcaseSlot", {
                  Dragged: Sk.dragged,
                  DropTarget: Sk.target,
                  DropOver: Sk.over
                })
              };
            return Xk ? (0, ak.jsx)("button", {
              ...Tk,
              type: "button",
              onClick: kk => {
                ie(Xk.key, qk ? null : kk.currentTarget)
              },
              children: (0, ak.jsx)(jk.c, {
                scope: Xk.scope,
                id: Xk.id,
                locked: !1
              })
            }, Ck) : (0, ak.jsx)("span", {
              ...Tk
            }, Ck)
          })), (0, ak.jsx)("span", {
            className: "AchievementCabinetShowcaseLabel",
            children: Jk("achievements:showcaseLabel")
          })]
        });
      return (0, ak.jsxs)("div", {
        ref: Rk,
        className: wk()("AchievementCabinetView", {
          SheetOpen: mk && null !== we
        }),
        children: [!Qk && (0, ak.jsx)(Ce, {
          tabs: Ge,
          onPick: de
        }), (0, ak.jsxs)("div", {
          className: "AchievementCabinetPanes",
          children: [(0, ak.jsxs)("div", {
            ...Dk.off(),
            ref: yk,
            className: "AchievementCabinetShelvesColumn",
            children: [qk && ue, (0, ak.jsx)("div", {
              ...Ve.scrollerProps,
              onScroll: () => {
                Xe.onShelvesScroll(), Ve.scrollerProps.onScroll()
              },
              ref: ck,
              className: wk()("AchievementCabinetShelves", {
                MoreBelow: rk
              }),
              children: (0, ak.jsxs)("div", {
                ref: Ak,
                className: "AchievementCabinetShelvesInner",
                children: [Qk && (0, ak.jsx)(Yk.e, {
                  tabs: Ge,
                  value: Ve.lit,
                  ariaLabel: Jk("achievementsTab:name"),
                  reselectable: !0,
                  onChange: de,
                  rowRef: lk
                }), !qk && ue, sk.map((kk => {
                  let {
                    set: Xk,
                    badges: Sk,
                    summary: Tk,
                    retiresAtMs: wk
                  } = kk;
                  return (0, ak.jsx)(Bk, {
                    snapshot: ek,
                    set: Xk,
                    badges: Sk,
                    summary: Tk,
                    retiresAtMs: wk,
                    nowMs: pk,
                    rarities: Ck.rarities,
                    picked: we,
                    onPick: ie,
                    dragProps: Dk.shelfBadge,
                    sectionRef: Ve.sectionRef(Xk.scope)
                  }, Xk.scope)
                })), bk.length > 0 && (0, ak.jsx)(Fk, {
                  groups: bk,
                  rarities: Ck.rarities,
                  picked: we,
                  onPick: ie,
                  dragProps: Dk.shelfBadge
                }), (0, ak.jsx)("div", {
                  ref: Ve.sectionRef(he),
                  children: (0, ak.jsx)(ke.c, {
                    snapshot: ek
                  })
                }), (0, ak.jsx)("div", {
                  ref: Xe.spaceRef,
                  className: "AchievementCabinetSheetSpace"
                })]
              })
            })]
          }), we && (0, ak.jsx)(Ik, {
            badge: we,
            snapshot: ek,
            context: Ck,
            shownKey: (null === Hk || void 0 === Hk ? void 0 : Hk.badgeKey) === we.key ? Hk.tierKey : null,
            onShowTier: kk => {
              vk({
                badgeKey: we.key,
                tierKey: kk
              })
            },
            onClose: () => {
              Xe.closing(), Ok(!1)
            },
            nowMs: pk
          }, we.key)]
        })]
      })
    }
  },
  45280: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => dk,
      c: () => Yk,
      f: () => Vk
    });
    var Xk = Ck(62),
      Sk = Ck(1510),
      Tk = Ck(2007),
      wk = Ck(45195),
      ik = Ck(42769),
      Gk = Ck(1402);

    function Vk(kk) {
      const [ek, Ck] = (0, Xk.useState)(null), [Sk, Tk] = (0, Xk.useState)(null);
      return {
        claiming: ek === kk,
        failed: Sk === kk,
        send: ek => {
          Ck(kk), Tk(null), ek().catch((ek => {
            console.warn("Couldn't claim achievements", ek), Tk(kk)
          })).finally((() => {
            Ck((ek => ek === kk ? null : ek))
          }))
        }
      }
    }

    function Yk(kk) {
      let {
        badge: ek,
        claims: Ck,
        className: Xk,
        failedClassName: Yk
      } = kk;
      const {
        t: dk,
        selectedLanguage: uk
      } = (0, Sk.D)(), Kk = Vk(ek.key), Qk = (0, wk.o)(ek);
      return Qk ? Qk.here ? (0, Gk.jsxs)(Gk.Fragment, {
        children: [(0, Gk.jsx)(Tk.i, {
          className: Xk,
          disabled: Kk.claiming,
          onClick: () => {
            Kk.send((() => Ck.claim(Qk.keys)))
          },
          children: [dk("achievements:claim"), ...(0, ik.I)(dk, uk.code, Qk.xp, Qk.rewards)].join(" \xb7 ")
        }), Kk.failed && (0, Gk.jsx)("span", {
          className: Yk,
          children: dk("achievements:claimFailed")
        })]
      }) : (0, Gk.jsx)(Tk.i, {
        className: Xk,
        disabled: !0,
        children: dk("achievements:claimIn", {
          game: (0, ik.x)(dk, ek.face.scope)
        })
      }) : null
    }

    function dk(kk) {
      let {
        snapshot: ek,
        claims: Ck,
        className: Xk,
        failedClassName: wk
      } = kk;
      const {
        t: ik,
        selectedLanguage: Yk
      } = (0, Sk.D)(), dk = Vk("all"), uk = ek.claimable.length;
      return 0 === uk ? null : (0, Gk.jsxs)(Gk.Fragment, {
        children: [(0, Gk.jsx)(Tk.i, {
          className: Xk,
          disabled: dk.claiming,
          analyticsClick: {
            id: "achievements.claim_all",
            value: String(uk)
          },
          onClick: () => {
            dk.send(Ck.claimAll)
          },
          children: ik("achievements:claimAll", {
            count: uk.toLocaleString(Yk.code)
          })
        }), dk.failed && (0, Gk.jsx)("span", {
          className: wk,
          children: ik("achievements:claimFailed")
        })]
      })
    }
  },
  45286: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Jk,
      f: () => Kk
    });
    Ck(45176);
    var Xk = Ck(62),
      Sk = Ck(1363),
      Tk = Ck.n(Sk),
      wk = Ck(1510),
      ik = Ck(1579),
      Gk = Ck(42737),
      Vk = Ck(45172),
      Yk = Ck(42769),
      dk = Ck(45292),
      uk = Ck(1402);

    function Kk() {
      const {
        t: kk
      } = (0, wk.D)();
      return (0, uk.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: kk("achievements:unverifiedHint"),
        children: kk("achievements:unverified")
      })
    }

    function Qk(kk) {
      let {
        snapshot: ek
      } = kk;
      const {
        t: Ck,
        selectedLanguage: Xk
      } = (0, wk.D)(), Sk = Xk.code, ik = (0, dk.e)(ek);
      return (0, uk.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, uk.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === ik.length ? Ck("achievements:creatorGamesEmpty") : Ck((0, Yk.S)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
        }), ik.map((kk => (0, uk.jsxs)("section", {
          className: Tk()("AchievementCreatorGame", {
            Current: kk.current
          }),
          children: [(0, uk.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, uk.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: kk.name
            }), (0, uk.jsx)(Kk, {}), (0, uk.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === kk.total ? Ck("achievements:creatorUnlockedCount", {
                count: kk.unlocked.toLocaleString(Sk)
              }) : Ck("achievements:unlockedCount", {
                unlocked: kk.unlocked.toLocaleString(Sk),
                total: kk.total.toLocaleString(Sk)
              })
            })]
          }), kk.achievements.map((kk => (0, uk.jsx)(Pk, {
            view: kk
          }, kk.key)))]
        }, kk.scope)))]
      })
    }
    const Jk = (0, Xk.memo)((function(kk) {
      let {
        snapshot: ek
      } = kk;
      const {
        t: Ck
      } = (0, wk.D)();
      return 0 === (0, dk.e)(ek).length ? null : (0, uk.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, uk.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: Ck("achievements:creatorGames")
        }), (0, uk.jsx)(Qk, {
          snapshot: ek
        })]
      })
    }));

    function Pk(kk) {
      let {
        view: ek
      } = kk;
      const {
        t: Ck,
        selectedLanguage: Xk
      } = (0, wk.D)(), Sk = null === ek.unlockedAt;
      return (0, uk.jsxs)(ik.e, {
        level: 2,
        surface: Sk ? "panel" : "card",
        className: Tk()("AchievementRow", {
          Locked: Sk
        }),
        children: [(0, uk.jsx)(Gk.c, {
          className: "AchievementRowIcon",
          scope: ek.scope,
          id: ek.id,
          locked: Sk
        }), (0, uk.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, uk.jsx)("span", {
            className: "AchievementRowTitle",
            children: ek.title
          }), (0, uk.jsx)("span", {
            className: "AchievementRowDescription",
            children: ek.description
          }), (0, uk.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [ek.progress && (0, uk.jsx)(Vk.b, {
              value: ek.progress.value,
              target: ek.progress.target
            }), null !== ek.unlockedAt && (0, uk.jsx)("span", {
              children: Ck("achievements:unlockedOn", {
                date: (0, Yk.d)(Xk.code, ek.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  45242: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Yk
    });
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(42333),
      wk = Ck(1510),
      ik = Ck(1917),
      Gk = Ck(42769),
      Vk = Ck(1402);

    function Yk(kk) {
      let {
        level: ek,
        totalXp: Ck,
        wide: Xk = !1
      } = kk;
      const {
        t: Yk,
        selectedLanguage: dk
      } = (0, wk.D)();
      if (!Tk.e) return null;
      const uk = dk.code,
        Kk = (0, Gk.R)(Yk, uk, ek);
      let Qk;
      return Xk ? Qk = Kk : void 0 !== Ck && (Qk = Yk("achievements:xp", {
        xp: Ck.toLocaleString(uk)
      })), (0, Vk.jsxs)("div", {
        className: Sk()("AchievementLevelChip", {
          Wide: Xk
        }),
        title: Kk,
        children: [(0, Vk.jsxs)("span", {
          className: "AchievementLevelChipBadge",
          style: {
            color: (0, Tk.k)(ek.level)
          },
          children: [(0, Vk.jsx)(ik.c, {
            name: "trophy"
          }), Yk("achievements:accountLevel", {
            level: ek.level.toLocaleString(uk)
          })]
        }), (Xk || void 0 !== Qk) && (0, Vk.jsxs)("span", {
          className: "AchievementLevelChipBody",
          children: [Xk && (0, Vk.jsx)("span", {
            className: "AchievementLevelChipBar",
            children: (0, Vk.jsx)("span", {
              className: "AchievementLevelChipFill",
              style: {
                width: 100 * ek.xpIntoLevel / ek.xpForNextLevel + "%"
              }
            })
          }), void 0 !== Qk && (0, Vk.jsx)("span", {
            className: "AchievementLevelChipText",
            children: Qk
          })]
        })]
      })
    }
  },
  45248: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Gk
    });
    const Xk = 64;
    var Sk = Ck(2058),
      Tk = Ck(1420),
      wk = Ck(5093),
      ik = Ck(42782);
    async function Gk(kk) {
      const ek = await Tk.userContextManager.getCurrentUserContext(),
        Ck = [];
      try {
        for (let Tk = 0; Tk < kk.length; Tk += Xk) {
          const ik = {
              achKeys: kk.slice(Tk, Tk + Xk)
            },
            Gk = await Sk.c.makeSocialApiRequest("/social/claim-achievements", ek, ik, {
              retries: 0
            });
          if (Ck.push(...Gk.achClaimed), Gk.achPass) {
            const {
              achPassSeasonId: kk,
              achPassXp: Ck,
              achPassGainedXp: Xk
            } = Gk.achPass;
            wk.d.noteClaimedXp(ek, kk, Ck, Xk)
          }
        }
      } finally {
        (0, ik.invalidatePlayerAchievements)()
      }
      return Ck
    }
  },
  45255: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => dk,
      e: () => Yk
    });
    var Xk = Ck(62),
      Sk = Ck(2058),
      Tk = Ck(1420),
      wk = Ck(42782);
    let ik = 0;
    const Gk = new Set;

    function Vk(kk) {
      ik = kk;
      for (const ek of Gk) ek()
    }

    function Yk() {
      const [kk, ek] = (0, Xk.useState)(ik > 0);
      return (0, Xk.useEffect)((() => {
        const kk = () => {
          ek(ik > 0)
        };
        return kk(), Gk.add(kk), () => {
          Gk.delete(kk)
        }
      }), []), kk
    }
    async function dk(kk) {
      Vk(ik + 1);
      try {
        const ek = {
            achKeys: [...kk]
          },
          Ck = await Sk.c.makeSocialApiRequest("/social/set-achievement-showcase", await Tk.userContextManager.getCurrentUserContext(), ek, {
            retries: 0
          });
        return (0, wk.invalidatePlayerAchievements)(), Ck.achShowcase
      } finally {
        Vk(ik - 1)
      }
    }
  },
  45292: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => wk,
      e: () => Tk
    });
    var Xk = Ck(4974);

    function Sk(kk, ek) {
      let Ck = 0;
      for (const Tk in kk.unlocks) {
        var Sk;
        (null === (Sk = (0, Xk.m)(Tk)) || void 0 === Sk ? void 0 : Sk.scope) === ek && Ck++
      }
      return Ck
    }

    function Tk(kk) {
      const {
        creatorSet: ek
      } = kk, Ck = [];
      if (ek) {
        const {
          scope: Tk,
          name: wk
        } = ek.game, ik = ek.achievements.map((ek => {
          const Ck = (0, Xk.h)(Tk, ek.id),
            Sk = Object.hasOwn(kk.unlocks, Ck) ? kk.unlocks[Ck] : null,
            wk = Object.hasOwn(kk.counters, Ck) ? kk.counters[Ck] : 0;
          return {
            key: Ck,
            scope: Tk,
            id: ek.id,
            title: ek.title,
            description: ek.description,
            unlockedAt: Sk,
            progress: null === Sk && void 0 !== ek.target ? {
              value: Math.min(wk, ek.target),
              target: ek.target
            } : null
          }
        }));
        Ck.push({
          scope: Tk,
          name: wk,
          current: !0,
          unlocked: Sk(kk, Tk),
          total: ik.length,
          achievements: [...ik.filter((kk => null !== kk.unlockedAt)), ...ik.filter((kk => null === kk.unlockedAt))]
        })
      }
      for (const Xk of kk.creatorGames) Xk.scope !== (null === ek || void 0 === ek ? void 0 : ek.game.scope) && Ck.push({
        scope: Xk.scope,
        name: Xk.name,
        current: !1,
        unlocked: Sk(kk, Xk.scope),
        total: null,
        achievements: []
      });
      return Ck
    }

    function wk(kk, ek) {
      const Ck = (0, Xk.m)(ek);
      if (!Ck || !(0, Xk.k)(Ck.scope)) return null;
      const [Sk] = Tk(kk), wk = null !== Sk && void 0 !== Sk && Sk.current && Sk.scope === Ck.scope ? Sk.achievements.find((kk => kk.key === ek)) : void 0;
      return wk ? {
        ...wk,
        gameName: Sk.name
      } : null
    }
  },
  45283: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Yk,
      g: () => Gk
    });
    var Xk = Ck(62),
      Sk = Ck(2058),
      Tk = Ck(1414);
    const wk = 6e4;
    let ik = null;

    function Gk() {
      const {
        userContext: kk,
        isUserContextUpdating: ek
      } = (0, Tk.b)(), [Ck, Gk] = (0, Xk.useState)(null);
      return (0, Xk.useEffect)((() => {
        if (ek) return;
        let Ck = !0;
        return Gk(null),
          function(kk, ek) {
            var Ck;
            if ((null === (Ck = ik) || void 0 === Ck ? void 0 : Ck.userContext) === kk && ek - ik.requestedAtMs < wk) return ik.response;
            const Xk = Sk.c.makeSocialApiRequest("/social/get-friends-achievements", kk, {}),
              Tk = {
                userContext: kk,
                response: Xk,
                requestedAtMs: ek
              };
            return ik = Tk, Xk.catch((() => {
              ik === Tk && (ik = null)
            })), Xk
          }(kk, Date.now()).then((kk => {
            Ck && null !== kk.achHeld && Gk(kk)
          })).catch((kk => {
            console.error("Failed to load friends' achievements", kk)
          })), () => {
            Ck = !1
          }
      }), [ek, kk]), Ck
    }
    let Vk = null;

    function Yk(kk, ek) {
      if (Vk) return Vk(ek);
      const Ck = {
        achKey: ek
      };
      return Sk.c.makeSocialApiRequest("/social/get-achievement-friends", kk, Ck).then((kk => kk.achFriends))
    }
  },
  45253: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Yk,
      f: () => dk,
      i: () => uk
    });
    var Xk = Ck(62),
      Sk = Ck(42752),
      Tk = Ck(45123),
      wk = Ck(45248),
      ik = Ck(45255),
      Gk = Ck(45202),
      Vk = Ck(45262);
    const Yk = {
        saveShowcase: ik.b,
        claim: wk.b
      },
      dk = {
        achAll: !0
      };

    function uk(kk, ek) {
      const [Ck, wk] = (0, Xk.useState)(null), ik = (0, Xk.useRef)(kk);
      (0, Xk.useEffect)((() => {
        ik.current = kk
      }), [kk]);
      const Yk = (0, Vk.b)(),
        dk = (0, Xk.useMemo)((() => {
          var ek;
          if (null === kk || void 0 === kk || !kk.achView || !kk.achAll) return null;
          const Xk = (null === Ck || void 0 === Ck ? void 0 : Ck.over) === kk ? Ck : null,
            wk = null === (ek = kk.achOwnClaimable) || void 0 === ek ? void 0 : ek.filter((kk => !(null !== Xk && void 0 !== Xk && Xk.claimed.includes(kk))));
          let ik;
          if (wk && kk.achOwnAll) ik = function(kk, ek, Ck, Xk) {
            var wk;
            const ik = {
              ...ek.achClaims
            };
            for (const Sk of Object.keys(ek.achUnlocks)) Object.hasOwn(ik, Sk) || Ck.includes(Sk) || (ik[Sk] = 0);
            return (0, Tk.c)({
              hasRecord: (null !== (wk = kk.achView.achXp) && void 0 !== wk ? wk : 0) > 0 || Object.keys(ek.achUnlocks).length > 0,
              releasedScopes: kk.achReleasedScopes,
              scopes: [],
              rewardScopes: [],
              unlocks: ek.achUnlocks,
              claims: ik,
              counters: ek.achCounters,
              showcase: kk.achView.achShowcase,
              creatorGames: [],
              creatorSet: null,
              companions: {}
            }, Sk.g, Xk)
          }(kk, kk.achOwnAll, wk, Yk);
          else {
            const ek = (0, Gk.d)(kk.achView, kk.achAll, kk.achReleasedScopes);
            ik = wk ? function(kk, ek, Ck) {
              const Xk = {
                ...kk.claims
              };
              for (const Sk of ek) delete Xk[Sk];
              const Tk = ek.filter((kk => Sk.g.givesClaimAt(kk, Ck))),
                wk = Tk.filter((kk => Sk.g.isClaimableIn(kk, [])));
              return {
                ...kk,
                hasRecord: kk.xp > 0 || Object.keys(kk.unlocks).length > 0,
                claims: Xk,
                unclaimed: Tk,
                claimable: wk
              }
            }(ek, wk, Yk) : ek
          }
          return null !== Xk && void 0 !== Xk && Xk.showcase ? {
            ...ik,
            showcase: Xk.showcase
          } : ik
        }), [kk, Ck, Yk]);
      if (!ek) return {
        snapshot: dk,
        saveShowcase: null,
        claims: null
      };
      const uk = kk => {
          const ek = ik.current;
          ek && wk((Ck => kk((null === Ck || void 0 === Ck ? void 0 : Ck.over) === ek ? Ck : {
            over: ek,
            showcase: null,
            claimed: []
          })))
        },
        Kk = async kk => {
          if (kk.length > 0) {
            const Ck = await ek.claim(kk);
            uk((kk => ({
              ...kk,
              claimed: [...kk.claimed, ...Ck]
            })))
          }
        };
      return {
        snapshot: dk,
        saveShowcase: async kk => {
          const Ck = await ek.saveShowcase(kk);
          uk((kk => ({
            ...kk,
            showcase: Ck
          })))
        },
        claims: {
          claim: Kk,
          claimAll: () => {
            var kk;
            return Kk(null !== (kk = null === dk || void 0 === dk ? void 0 : dk.claimable) && void 0 !== kk ? kk : [])
          }
        }
      }
    }
  },
  45262: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => wk
    });
    var Xk = Ck(62),
      Sk = Ck(45165),
      Tk = Ck(5091);

    function wk() {
      const [kk, ek] = (0, Xk.useState)(Tk.B);
      return (0, Xk.useEffect)((() => (0, Sk.e)((() => {
        ek((0, Tk.B)())
      }))), []), kk
    }
  },
  45272: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Sk
    });
    var Xk = Ck(62);

    function Sk(kk) {
      let {
        pages: ek,
        bodyRef: Ck,
        innerRef: Sk,
        tabsRef: Tk,
        mountedCount: wk,
        lastMounted: ik,
        placeFocused: Gk
      } = kk;
      const Vk = (0, Xk.useRef)(new Map),
        [Yk, dk] = (0, Xk.useState)(null),
        uk = (0, Xk.useRef)(Yk),
        Kk = (0, Xk.useRef)(0),
        [Qk, Jk] = (0, Xk.useState)(ek[0]),
        Pk = null !== Yk && void 0 !== Yk ? Yk : ek.includes(Qk) ? Qk : ek[0],
        xk = (0, Xk.useRef)(Gk);
      xk.current = Gk;
      const ck = kk => {
          uk.current = kk, dk(kk)
        },
        Ak = kk => {
          var ek;
          const Xk = Ck.current,
            Sk = Vk.current.get(kk);
          void 0 !== Sk && (!0 !== (null === (ek = xk.current) || void 0 === ek ? void 0 : ek.call(xk, Sk)) && (null === Sk.previousElementSibling ? Xk.scrollTop = 0 : Sk.scrollIntoView({
            block: "start"
          })), Kk.current = Xk.scrollTop)
        },
        yk = () => {
          null !== uk.current && Ak(uk.current)
        },
        Uk = () => {
          const kk = Ck.current,
            Xk = kk.getBoundingClientRect().top,
            Sk = ek.map((kk => {
              var ek, Ck;
              return (null !== (ek = null === (Ck = Vk.current.get(kk)) || void 0 === Ck ? void 0 : Ck.getBoundingClientRect().top) && void 0 !== ek ? ek : 1 / 0) - Xk
            })),
            Tk = null === ik && kk.scrollTop + kk.clientHeight >= kk.scrollHeight - 1;
          Jk(ek[function(kk, ek) {
            if (ek) return kk.length - 1;
            const Ck = kk.findLastIndex((kk => kk <= 1));
            return Math.max(0, Ck)
          }(Sk, Tk)])
        },
        Rk = () => {
          null !== uk.current && (ck(null), Uk())
        };
      (0, Xk.useLayoutEffect)((() => {
        null === uk.current || ek.includes(uk.current) || Rk()
      })), (0, Xk.useLayoutEffect)((() => {
        const kk = uk.current;
        null !== kk && (null === ik || ek.indexOf(ik) < ek.indexOf(kk)) && Ak(kk)
      }), [wk]), (0, Xk.useEffect)((() => {
        const kk = new ResizeObserver(yk);
        return kk.observe(Ck.current), kk.observe(Sk.current), () => {
          kk.disconnect()
        }
      }), []);
      const lk = (0, Xk.useRef)(new Map);
      return {
        lit: Pk,
        held: Yk,
        jumpTo: kk => {
          ck(kk), Ak(kk)
        },
        placeHeld: yk,
        sectionRef: kk => {
          let ek = lk.current.get(kk);
          return void 0 === ek && (ek = ek => {
            ek ? Vk.current.set(kk, ek) : Vk.current.delete(kk)
          }, lk.current.set(kk, ek)), ek
        },
        scrollerProps: {
          onScroll: () => {
            null === uk.current ? Uk() : Math.abs(Ck.current.scrollTop - Kk.current) > 1 && Rk()
          },
          onClick: kk => {
            var ek;
            null !== (ek = Tk.current) && void 0 !== ek && ek.contains(kk.target) || Rk()
          },
          onFocus: kk => {
            var ek;
            const Ck = null === uk.current ? null : Vk.current.get(uk.current);
            !Ck || Ck.contains(kk.target) || null !== (ek = Tk.current) && void 0 !== ek && ek.contains(kk.target) || Rk()
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);