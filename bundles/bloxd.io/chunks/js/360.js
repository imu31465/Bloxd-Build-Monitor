export const id = 360;
export const ids = [360];
export const modules = {
  44676: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => tR
    });
    var rk = jk(76),
      Yk = jk(94),
      Qk = jk(1383),
      wk = jk.n(Qk),
      Tk = jk(4490),
      ck = jk(41835),
      yk = jk(1528),
      Uk = jk(4553),
      Ak = jk(38898),
      Ck = jk(7047),
      Ek = jk(44684),
      Gk = jk(44382),
      Lk = jk(1970),
      Dk = jk(1842),
      bk = jk(1867),
      Bk = jk(44692),
      Ik = jk(44372),
      dk = jk(757),
      lk = jk(163);
    const Sk = 5;

    function qk(kk, Rk) {
      return null !== Rk && kk.achName.toLowerCase() === Rk.toLowerCase()
    }
    var nk = jk(5505),
      Kk = jk(4942),
      ak = jk(1454),
      pk = jk(2220),
      zk = jk(44698),
      Fk = jk(1413);

    function Hk(kk) {
      let {
        friends: Rk,
        achievementKey: jk,
        companion: Yk
      } = kk;
      const {
        t: Qk,
        selectedLanguage: Tk
      } = (0, yk.D)(), {
        userContext: ck
      } = (0, ak.d)(), [Uk, Ak] = (0, rk.useState)(null), [Ck, Ek] = (0, rk.useState)(null), Gk = (0, rk.useRef)(!0);
      (0, rk.useEffect)((() => (Gk.current = !0, () => {
        Gk.current = !1
      })), []);
      const Lk = function(kk, Rk, jk) {
        const rk = (0, lk.b)(kk.achHeld, Rk);
        if (!rk) return null;
        const Yk = rk.achNamed.map((Rk => kk.achFriends[Rk]));
        null !== rk.achWith && (Yk.push(kk.achFriends[rk.achWith]), Yk.sort(((kk, Rk) => kk.achName.localeCompare(Rk.achName))));
        const Qk = kk => qk(kk, jk),
          wk = Yk.some(Qk),
          Tk = wk ? rk.achCount - 1 : rk.achCount;
        return 0 === Tk ? null : {
          count: Tk,
          named: Yk.filter((kk => !Qk(kk))).slice(0, Sk),
          others: wk
        }
      }(Rk, jk, Yk);
      if (!Lk) return null;
      const Dk = (null === Uk || void 0 === Uk ? void 0 : Uk.key) === jk ? function(kk, Rk) {
          return kk.filter((kk => !qk(kk, Rk)))
        }(Uk.friends, Yk) : null,
        Bk = Dk && Dk.length > 0 ? Dk : null,
        Ik = null !== Bk && void 0 !== Bk ? Bk : Lk.named,
        dk = Bk ? 0 : Lk.count - Lk.named.length,
        nk = Bk ? Bk.length : Lk.count;
      return (0, Fk.jsxs)("div", {
        className: "AchievementFriendsLine",
        children: [(0, Fk.jsxs)("span", {
          className: "AchievementFriendsLineCount",
          children: [(0, Fk.jsx)(bk.e, {
            name: "user-group"
          }), Zk(Qk, nk.toLocaleString(Tk.code), 1 === nk, Lk.others)]
        }), Ik.length > 0 && (0, Fk.jsxs)("span", {
          className: wk()("AchievementFriendsLineNames", {
            AchievementFriendsLineEveryone: null !== Bk
          }),
          children: [Ik.map((kk => (0, Fk.jsx)(tk, {
            friend: kk
          }, kk.achName))), dk > 0 && (0, Fk.jsx)("button", {
            type: "button",
            className: "AchievementFriendsLineMore",
            disabled: Ck === jk,
            onClick: () => {
              if (Ck === jk) return;
              const kk = jk;
              Ek(kk), (0, zk.e)(ck, kk).then((Rk => {
                Gk.current && Rk && Rk.length > 0 && Ak({
                  key: kk,
                  friends: Rk
                })
              })).catch((kk => {
                console.error("Failed to load an achievement's friends", kk), Gk.current && pk.e.showMessage({
                  translationKey: "achievements:friendsMoreFailed"
                })
              })).finally((() => {
                Gk.current && Ek((Rk => Rk === kk ? null : Rk))
              }))
            },
            children: Qk("achievements:friendsMore", {
              count: dk.toLocaleString(Tk.code)
            })
          })]
        })]
      })
    }

    function Zk(kk, Rk, jk, rk) {
      return rk ? jk ? kk("achievements:otherFriendsHaveOne") : kk("achievements:otherFriendsHaveMany", {
        count: Rk
      }) : jk ? kk("achievements:friendsHaveOne") : kk("achievements:friendsHaveMany", {
        count: Rk
      })
    }

    function tk(kk) {
      let {
        friend: Rk
      } = kk;
      const jk = (0, rk.useRef)(null);
      return (0, rk.useEffect)((() => () => {
        Kk.d.release(jk)
      }), []), (0, Fk.jsx)("button", {
        ref: jk,
        type: "button",
        className: "AchievementFriendName",
        [Kk.f]: !0,
        onClick: () => {
          const kk = (0, nk.e)(Rk.achName);
          Kk.d.toggle(jk, {
            playerSocialPreview: null !== kk && void 0 !== kk ? kk : Xk(Rk),
            isFriend: !0,
            showLocation: void 0 !== kk,
            anchor: jk.current
          })
        },
        children: Rk.achName
      })
    }

    function Xk(kk) {
      return {
        isError: !1,
        name: kk.achName,
        urlId: kk.achUrlId,
        ranks: [],
        cosmetics: {},
        nameColour: dk.e,
        location: {
          status: "offline"
        }
      }
    }
    var xk = jk(38625),
      Jk = jk(44375),
      Nk = jk(44700),
      vk = jk(44364),
      fk = jk(44392),
      ik = jk(41826),
      Vk = jk(1606);

    function sk(kk) {
      let {
        badge: Rk,
        snapshot: jk,
        context: Yk,
        shownKey: Qk,
        onShowTier: Tk,
        onClose: ck,
        nowMs: Uk
      } = kk;
      const {
        t: Ak,
        selectedLanguage: Ek
      } = (0, yk.D)(), Dk = (0, Gk.t)(Rk, Qk), dk = (0, Gk.r)(Rk, Dk), lk = null === Dk.unlockedAt, Sk = (0, ik.n)(Ak, Dk), qk = lk ? Dk : Rk.next, nk = null === qk || null === qk.countsIn || qk.hidden ? null : (0, ik.j)(Ak, qk.countsIn, qk.scope, qk.countsInMaxPerMinute), Kk = Yk.rarities.get(Dk.key), ak = lk || Dk.toClaim ? (0, ik.N)(Ak, Ek.code, Dk.xp) : null, pk = (0, Jk.l)(Ak, Ek.code, Dk, Uk), zk = (0, rk.useRef)(null), Zk = (0, rk.useRef)(null), {
        after: tk
      } = (0, Ck.g)(zk, "y", Dk.key), Xk = (0, rk.useRef)(!0);
      return (0, rk.useEffect)((() => {
        var kk;
        null === Qk || Xk.current || (null === (kk = Zk.current) || void 0 === kk || kk.focus());
        Xk.current = !1
      }), [Qk]), (0, Fk.jsxs)(Vk.b, {
        level: 3,
        size: "medium",
        surface: "panel",
        ref: zk,
        className: wk()("AchievementCabinetDetail", (0, Ik.g)(Dk.difficulty), {
          MoreBelow: tk
        }),
        children: [(0, Fk.jsx)(Lk.T, {
          className: "AchievementCabinetDetailClose",
          ariaLabel: Ak("notifications:close"),
          onClick: ck,
          children: (0, Fk.jsx)(bk.e, {
            name: "xmark"
          })
        }), (0, Fk.jsxs)("div", {
          ref: Zk,
          className: "AchievementCabinetDetailHead",
          tabIndex: -1,
          children: [(0, Fk.jsx)(xk.c, {
            className: "AchievementCabinetDetailIcon",
            scope: Dk.scope,
            id: Dk.id,
            locked: lk,
            hidden: Dk.hidden
          }), (0, Fk.jsxs)("div", {
            className: "AchievementCabinetDetailHeading",
            children: [(0, Fk.jsx)("span", {
              className: "AchievementCabinetDetailTitle",
              children: (0, ik.C)(Ak, Dk)
            }), (0, Fk.jsxs)("span", {
              className: "AchievementCabinetDetailSub",
              children: [(0, Fk.jsx)("span", {
                children: (0, ik.v)(Ak, Dk.scope)
              }), Dk.tier && (0, Fk.jsx)("span", {
                children: (0, ik.x)(Ak, Dk.tier)
              }), (0, Fk.jsx)(Ik.c, {
                difficulty: Dk.difficulty
              }), null !== ak && (0, Fk.jsx)("span", {
                children: ak
              }), Dk.toClaim && (0, Fk.jsx)("span", {
                className: "AchievementCabinetDetailClaimTag",
                children: Ak("achievements:toClaimTag")
              }), null !== pk && (0, Fk.jsx)("span", {
                children: pk
              })]
            })]
          })]
        }), (Sk || null !== nk) && (0, Fk.jsxs)("p", {
          className: "AchievementCabinetDetailDescription",
          children: [Sk, null !== nk && (0, Fk.jsx)(mk, {
            text: nk
          })]
        }), (0, Fk.jsx)(uk, {
          view: Dk
        }), Kk && (0, Fk.jsx)(fk.e, {
          rarity: Kk
        }), null !== Dk.companion && (0, Fk.jsxs)("span", {
          className: "AchievementCabinetDetailCompanion",
          children: [(0, Fk.jsx)(bk.e, {
            name: "user-group"
          }), Ak("achievements:earnedWith", {
            name: Dk.companion
          })]
        }), Yk.friends && (0, Fk.jsx)(Hk, {
          friends: Yk.friends,
          achievementKey: Dk.key,
          companion: Dk.companion
        }), (Yk.claims || Yk.saveShowcase) && (0, Fk.jsxs)("div", {
          className: wk()("AchievementCabinetDetailActions", {
            Hidden: lk
          }),
          children: [Yk.claims && (0, Fk.jsx)(Bk.d, {
            badge: Rk,
            claims: Yk.claims,
            className: "AchievementCabinetDetailAction",
            failedClassName: "AchievementCabinetDetailActionFailed"
          }), null !== Rk.face.unlockedAt && Yk.saveShowcase && (0, Fk.jsx)(hk, {
            badge: Rk,
            snapshot: jk,
            save: Yk.saveShowcase
          })]
        }), dk.length > 0 && (0, Fk.jsx)("ol", {
          className: "AchievementCabinetTiers",
          children: dk.map((kk => (0, Fk.jsx)("li", {
            children: (0, Fk.jsx)(Pk, {
              view: kk,
              next: kk === Rk.next,
              onPick: () => {
                Tk(kk.key)
              }
            })
          }, kk.key)))
        })]
      })
    }

    function uk(kk) {
      let {
        view: Rk
      } = kk;
      const {
        t: jk,
        selectedLanguage: rk
      } = (0, yk.D)();
      return null !== Rk.unlockedAt ? (0, Fk.jsx)("span", {
        className: "AchievementCabinetDetailDate",
        children: Rk.undated ? jk("achievements:earned") : jk("achievements:unlockedOn", {
          date: (0, ik.e)(rk.code, Rk.unlockedAt)
        })
      }) : Rk.hidden ? (0, Fk.jsx)("span", {
        className: "AchievementCabinetDetailSecret",
        children: jk("achievements:secretProgress")
      }) : Rk.progress && (0, Fk.jsx)(vk.c, {
        value: Rk.progress.value,
        target: Rk.progress.target
      })
    }

    function Pk(kk) {
      let {
        view: Rk,
        next: jk,
        onPick: rk
      } = kk;
      const {
        t: Yk,
        selectedLanguage: Qk
      } = (0, yk.D)(), Tk = null === Rk.unlockedAt, ck = Tk ? (0, ik.N)(Yk, Qk.code, Rk.xp) : Rk.undated ? Yk("achievements:earned") : (0, ik.e)(Qk.code, Rk.unlockedAt);
      return (0, Fk.jsxs)("button", {
        type: "button",
        className: wk()("AchievementCabinetTier", (0, Ik.g)(Rk.difficulty), {
          Locked: Tk,
          Next: jk
        }),
        onClick: rk,
        children: [(0, Fk.jsx)(xk.c, {
          scope: Rk.scope,
          id: Rk.id,
          locked: Tk,
          hidden: Rk.hidden,
          lockBadge: !1
        }), (0, Fk.jsxs)("span", {
          className: "AchievementCabinetTierBody",
          children: [(0, Fk.jsxs)("span", {
            className: "AchievementCabinetTierTitle",
            children: [(0, Fk.jsx)("span", {
              children: (0, ik.C)(Yk, Rk)
            }), (0, Fk.jsxs)("span", {
              className: "AchievementCabinetTierMeta",
              children: [(0, Fk.jsx)(Ik.c, {
                difficulty: Rk.difficulty
              }), null !== ck && (0, Fk.jsxs)("span", {
                children: [ck, Rk.toClaim && (0, Fk.jsxs)(Fk.Fragment, {
                  children: [" \xb7 ", (0, Fk.jsx)("span", {
                    className: "AchievementCabinetTierClaim",
                    children: Yk("achievements:toClaimTag")
                  })]
                })]
              })]
            })]
          }), (0, Fk.jsx)("span", {
            className: "AchievementCabinetTierDescription",
            children: (0, ik.n)(Yk, Rk)
          }), jk && (0, Fk.jsx)(uk, {
            view: Rk
          })]
        })]
      })
    }

    function mk(kk) {
      let {
        text: Rk
      } = kk;
      return (0, Fk.jsx)(Dk.c, {
        delayShow: 0,
        tapToggles: !0,
        edgeGap: 8,
        tooltipInner: (0, Fk.jsx)("div", {
          className: "CircleInfoTooltip",
          children: Rk
        }),
        children: (0, Fk.jsx)("button", {
          type: "button",
          className: "AchievementCabinetDetailCountsIn",
          "aria-label": Rk,
          children: (0, Fk.jsx)(bk.e, {
            name: "circle-question"
          })
        })
      })
    }

    function hk(kk) {
      let {
        badge: Rk,
        snapshot: jk,
        save: Yk
      } = kk;
      const {
        t: Qk
      } = (0, yk.D)(), [wk, Tk] = (0, rk.useState)(!1), Uk = (0, Nk.i)(), [Ak, Ck] = (0, rk.useState)(null), Ek = kk => (0, Gk.c)(Rk, kk), Bk = jk.showcase.some(Ek), Ik = !Bk && jk.showcase.length >= ck.h;
      return (0, Fk.jsxs)(Fk.Fragment, {
        children: [(0, Fk.jsx)(Dk.c, {
          tooltipInner: Qk("achievements:showcaseFull"),
          hideTooltip: !Ik,
          children: (0, Fk.jsxs)(Lk._, {
            className: "AchievementCabinetDetailAction",
            active: Bk,
            disabled: Ik || wk || Uk,
            onClick: () => {
              const kk = Rk.face.key;
              Tk(!0), Ck(null), Yk(Bk ? jk.showcase.filter((kk => !Ek(kk))) : [...jk.showcase, kk]).catch((Rk => {
                console.warn("Couldn't save the achievement showcase", Rk), Ck(kk)
              })).finally((() => {
                Tk(!1)
              }))
            },
            children: [(0, Fk.jsx)(bk.e, {
              name: "star"
            }), Qk(Bk ? "achievements:showcaseRemove" : "achievements:showcaseAdd")]
          })
        }), Ak === Rk.face.key && (0, Fk.jsx)("span", {
          className: "AchievementCabinetDetailActionFailed",
          children: Qk("achievements:showcaseFailed")
        })]
      })
    }
    var gk = jk(472);
    const ek = (0, rk.memo)((function(kk) {
      let {
        badge: Rk,
        rarities: jk,
        picked: rk,
        onPick: Yk,
        dragProps: Qk,
        endsIn: Tk = null,
        caption: ck = null
      } = kk;
      const {
        t: Uk,
        selectedLanguage: Ak
      } = (0, yk.D)(), {
        face: Ck
      } = Rk, Ek = Rk.tiers.length > 1, Lk = jk.get(Ck.key), Dk = (0, Gk.j)(Rk), bk = null !== Dk, Bk = [(0, ik.C)(Uk, Ck), ...Lk ? [(0, ik.u)(Uk, Ak.code, Lk)] : [], ...bk ? [Uk("achievements:toClaimTag")] : [], ...Tk ? [(0, ik.q)(Uk, Ak.code, Tk)] : [], ...null !== ck ? [ck] : []].join(" \xb7 ");
      return (0, Fk.jsxs)("button", {
        ...Qk,
        type: "button",
        className: wk()("AchievementCabinetBadge", {
          Picked: rk,
          ToClaim: bk
        }),
        "aria-pressed": rk,
        title: Bk,
        onClick: kk => {
          Yk(Rk.key, kk.currentTarget)
        },
        children: [(0, Fk.jsxs)("span", {
          className: "AchievementCabinetBadgeTile",
          children: [(0, Fk.jsx)(xk.c, {
            scope: Ck.scope,
            id: Ck.id,
            locked: null === Ck.unlockedAt,
            hidden: Ck.hidden,
            lockBadge: !1
          }), Dk && (0, Fk.jsx)("span", {
            className: wk()("AchievementCabinetBadgeClaim", {
              Here: Dk.here
            })
          }), Tk && (0, Fk.jsx)("span", {
            className: "AchievementCabinetBadgeEndsIn",
            children: (0, ik.A)(Uk, Ak.code, Tk)
          }), Ek && (0, Fk.jsx)("span", {
            className: "AchievementCabinetBadgeTiers",
            children: Rk.tiers.map((kk => (0, Fk.jsx)("span", {
              className: wk()("AchievementCabinetBadgeTier", {
                Earned: null !== kk.unlockedAt,
                ToClaim: kk.toClaim
              })
            }, kk.key)))
          })]
        }), null !== ck && (0, Fk.jsx)("span", {
          className: "AchievementCabinetBadgeCaption",
          children: ck
        })]
      })
    }), Wk);

    function Wk(kk, Rk) {
      let {
        endsIn: jk = null,
        ...rk
      } = kk, {
        endsIn: Yk = null,
        ...Qk
      } = Rk;
      return (0, gk.Dd)(rk, Qk) && (0, gk.Dd)(jk, Yk)
    }
    var Ok = jk(44390);

    function Mk(kk) {
      let {
        snapshot: Rk,
        set: jk,
        badges: rk,
        summary: Yk,
        retiresAtMs: Qk,
        nowMs: Tk,
        rarities: ck,
        picked: Uk,
        onPick: Ak,
        dragProps: Ck,
        sectionRef: Ek
      } = kk;
      const {
        t: Gk,
        selectedLanguage: Lk
      } = (0, yk.D)(), Dk = Lk.code, Bk = (0, Ok.p)(Rk, jk.scope), Ik = null === Qk || Yk.mastered ? null : (0, Jk.d)(Qk, Tk), dk = Gk("achievements:toClaim", {
        count: Yk.toClaim.toLocaleString(Dk)
      });
      return (0, Fk.jsxs)("section", {
        ref: Ek,
        className: "AchievementCabinetShelf",
        children: [(0, Fk.jsxs)("div", {
          className: "AchievementCabinetShelfLabel",
          children: [Yk.mastered && (0, Fk.jsx)(bk.e, {
            name: "crown"
          }), (0, Fk.jsx)("span", {
            children: (0, ik.v)(Gk, jk.scope)
          }), Bk > 0 && (0, Fk.jsx)("span", {
            className: "AchievementCabinetShelfSecrets",
            children: 1 === Bk ? Gk("achievements:secretsEarnedOne") : Gk("achievements:secretsEarnedMany", {
              count: Bk.toLocaleString(Dk)
            })
          }), Ik && (0, Fk.jsx)("span", {
            className: "AchievementCabinetShelfEndsIn",
            children: (0, ik.q)(Gk, Dk, Ik)
          }), (0, Fk.jsx)("span", {
            className: wk()("AchievementCabinetShelfCount", {
              Mastered: Yk.mastered
            }),
            children: Gk("achievements:unlockedCount", {
              unlocked: Yk.unlocked,
              total: Yk.total
            })
          }), Yk.toClaim > 0 && (0, Fk.jsx)("span", {
            className: "AchievementCabinetShelfClaim",
            title: dk,
            "aria-label": dk,
            children: Yk.toClaim.toLocaleString(Dk)
          })]
        }), (0, Fk.jsx)(Vk.b, {
          level: 3,
          surface: "panel",
          className: "AchievementCabinetShelfItems",
          children: rk.map((kk => {
            const Rk = (0, Jk.h)(kk, Tk);
            return (0, Fk.jsx)(ek, {
              badge: kk,
              rarities: ck,
              picked: kk === Uk,
              onPick: Ak,
              dragProps: Ck(kk),
              endsIn: null === Rk || Rk === Qk ? null : (0, Jk.d)(Rk, Tk)
            }, kk.key)
          }))
        })]
      })
    }

    function kR(kk) {
      let {
        groups: Rk,
        rarities: jk,
        picked: rk,
        onPick: Yk,
        dragProps: Qk
      } = kk;
      const {
        t: wk,
        selectedLanguage: Tk
      } = (0, yk.D)();
      return (0, Fk.jsxs)("section", {
        className: "AchievementCabinetShelf AchievementCabinetLimitedTime",
        children: [(0, Fk.jsx)("div", {
          className: "AchievementCabinetShelfLabel",
          children: (0, Fk.jsx)("span", {
            children: wk("achievements:limitedTime")
          })
        }), Rk.map((kk => {
          var Rk;
          let {
            set: ck,
            badges: yk
          } = kk;
          return (0, Fk.jsxs)("div", {
            className: "AchievementCabinetLimitedTimeGroup",
            children: [ck && (0, Fk.jsx)("span", {
              className: "AchievementCabinetLimitedTimeGame",
              children: (0, ik.v)(wk, ck.scope)
            }), (0, Fk.jsx)(Vk.b, {
              level: 3,
              surface: "panel",
              className: "AchievementCabinetShelfItems",
              children: yk.map((kk => {
                const Rk = (0, Jk.p)(kk.face.definition);
                return (0, Fk.jsx)(ek, {
                  badge: kk,
                  rarities: jk,
                  picked: kk === rk,
                  onPick: Yk,
                  dragProps: Qk(kk),
                  caption: null === Rk ? null : (0, ik.h)(Tk.code, Rk)
                }, kk.key)
              }))
            })]
          }, null !== (Rk = null === ck || void 0 === ck ? void 0 : ck.scope) && void 0 !== Rk ? Rk : "")
        }))]
      })
    }
    var RR = jk(44702),
      jR = jk(38907);

    function rR(kk) {
      let {
        tabs: Rk,
        onPick: jk
      } = kk;
      const Yk = (0, rk.useRef)(null),
        Qk = Rk.map((kk => kk.value)).join(),
        {
          before: Tk,
          after: ck
        } = (0, Ck.g)(Yk, "x", Qk),
        yk = (kk, Rk) => {
          const jk = Yk.current,
            rk = kk * jk.clientWidth * .75,
            Qk = (0, Ck.c)(jk, "x", jk.scrollLeft + rk),
            wk = kk < 0 ? jk.firstElementChild : jk.lastElementChild;
          (kk < 0 ? !Qk.before : !Qk.after) && wk instanceof HTMLElement && document.activeElement === Rk && Rk.matches(":focus-visible") && wk.focus({
            preventScroll: !0
          }), jk.scrollBy({
            left: rk,
            behavior: "smooth"
          })
        };
      return (0, Fk.jsxs)("div", {
        className: "AchievementSetPickerFrame",
        children: [Tk && (0, Fk.jsx)(YR, {
          direction: -1,
          onClick: yk
        }), (0, Fk.jsx)("div", {
          ref: Yk,
          className: wk()("AchievementSetPicker", {
            FadeBefore: Tk,
            FadeAfter: ck
          }),
          children: Rk.map((kk => (0, Fk.jsxs)("button", {
            type: "button",
            className: "AchievementSetPickerChip",
            onMouseDown: Lk.db,
            onClick: () => {
              jk(kk.value)
            },
            children: [(0, Fk.jsx)(jR.e, {
              icon: kk.icon
            }), kk.label]
          }, kk.value)))
        }), ck && (0, Fk.jsx)(YR, {
          direction: 1,
          onClick: yk
        })]
      })
    }

    function YR(kk) {
      let {
        direction: Rk,
        onClick: jk
      } = kk;
      const {
        t: rk
      } = (0, yk.D)();
      return (0, Fk.jsx)("button", {
        type: "button",
        className: wk()("AchievementSetPickerArrow", Rk < 0 ? "AchievementSetPickerArrowBefore" : "AchievementSetPickerArrowAfter"),
        "aria-label": rk(Rk < 0 ? "achievements:setsBack" : "achievements:setsMore"),
        "data-pad-ignore": !0,
        onClick: kk => {
          jk(Rk, kk.currentTarget)
        },
        children: (0, Fk.jsx)(bk.e, {
          name: Rk < 0 ? "caret-left" : "caret-right"
        })
      })
    }
    var QR = jk(44705);

    function wR(kk, Rk, jk) {
      const rk = [...kk];
      return jk < rk.length ? [rk[Rk], rk[jk]] = [rk[jk], rk[Rk]] : rk.push(...rk.splice(Rk, 1)), rk
    }

    function TR(kk, Rk, jk) {
      let rk;
      if ("shelf" === Rk.from) {
        if (null === Rk.badge.face.unlockedAt || "off" === jk) return null;
        rk = function(kk, Rk, jk) {
          const rk = kk.findIndex((kk => (0, Gk.c)(Rk, kk))),
            Yk = [...kk];
          return -1 !== rk ? (Yk[rk] = Rk.face.key, wR(Yk, rk, jk)) : (jk < Yk.length ? Yk[jk] = Rk.face.key : Yk.push(Rk.face.key), Yk)
        }(kk, Rk.badge, jk)
      } else {
        if (Rk.index < 0 || Rk.index >= kk.length) return null;
        const {
          index: Yk
        } = Rk;
        rk = "off" === jk ? kk.filter(((kk, Rk) => Rk !== Yk)) : wR(kk, Yk, jk)
      }
      return rk.length === kk.length && rk.every(((Rk, jk) => Rk === kk[jk])) || rk.length > ck.h ? null : rk
    }
    const cR = 400,
      yR = 8,
      UR = 24,
      AR = 48,
      CR = .84,
      ER = 50,
      GR = "data-achievement-drop",
      LR = {
        phase: "idle"
      },
      DR = {
        type: "none"
      };

    function bR(kk, Rk) {
      return {
        state: kk,
        effect: Rk
      }
    }

    function BR(kk) {
      return bR(LR, "dragging" === kk.phase ? {
        type: "cancel"
      } : "pending" === kk.phase ? {
        type: "release"
      } : DR)
    }

    function IR(kk, Rk, jk) {
      return Math.hypot(Rk - kk.startX, jk - kk.startY) > yR
    }

    function dR(kk) {
      return String(kk)
    }
    var lR = jk(12790);
    const SR = 600,
      qR = 150;

    function nR(kk, Rk) {
      var jk, rk, Yk;
      return "off" === (Yk = null === (jk = document.elementFromPoint(kk, Rk)) || void 0 === jk || null === (rk = jk.closest(`[${GR}]`)) || void 0 === rk ? void 0 : rk.getAttribute(GR)) || "row" === Yk ? Yk : null !== Yk && void 0 !== Yk && /^\d+$/.test(Yk) ? Number(Yk) : null
    }

    function KR(kk) {
      const Rk = new AbortController;
      window.addEventListener("click", (jk => {
        jk.target instanceof Node && kk.contains(jk.target) && (jk.preventDefault(), jk.stopPropagation()), Rk.abort()
      }), {
        capture: !0,
        signal: Rk.signal
      }), setTimeout((() => {
        Rk.abort()
      }), SR)
    }

    function aR(kk, Rk, jk, rk, Yk, Qk, wk) {
      let Tk, ck = LR,
        yk = 0,
        Uk = 0,
        Ak = null,
        Ck = {
          x: kk.clientX,
          y: kk.clientY
        },
        Ek = !1,
        Gk = !1;
      const Lk = new AbortController,
        Dk = kk.target instanceof Node && kk.target !== Rk ? kk.target : null;
      null === Dk || void 0 === Dk || Dk.addEventListener("touchmove", Yk, {
        passive: !1,
        signal: Lk.signal
      });
      const bk = () => {
          if (null === Ak) return null;
          const kk = (Rk = Ck.x, jk = Ck.y, rk = Ak.height, {
            x: Rk,
            y: jk - UR - rk / 2
          });
          var Rk, jk, rk;
          Ak.moveTo(kk.x, kk.y);
          const Yk = nR(kk.x, kk.y);
          return Gk = "number" === typeof Yk || "row" === Yk, "row" === Yk ? null : Yk
        },
        Bk = (kk, Rk) => {
          Ck = {
            x: kk,
            y: Rk
          }, Qk().over(jk, bk())
        },
        Ik = kk => {
          const Rk = kk - Uk;
          if (Uk = kk, yk = requestAnimationFrame(Ik), null === rk || !Ek || Gk) return;
          const jk = rk.getBoundingClientRect(),
            Yk = rk.scrollTop;
          rk.scrollTop += function(kk, Rk, jk, rk) {
            const Yk = Math.min(AR, (jk - Rk) / 3);
            if (Yk <= 0) return 0;
            const Qk = kk < Rk + Yk ? -(Rk + Yk - kk) : kk > jk - Yk ? kk - (jk - Yk) : 0;
            if (0 === Qk) return 0;
            const wk = Math.ceil(CR * Math.min(rk, ER) * Math.min(1, Math.abs(Qk) / Yk));
            return Math.sign(Qk) * wk
          }(Ck.y, jk.top, jk.bottom, Rk), rk.scrollTop !== Yk && Bk(Ck.x, Ck.y)
        },
        dk = kk => {
          var jk;
          clearTimeout(Tk), cancelAnimationFrame(yk), Lk.abort(), null === (jk = Ak) || void 0 === jk || jk.remove(), Ak = null, kk && KR(Rk), wk()
        },
        lk = kk => {
          switch (kk.type) {
            case "none":
              return;
            case "wait":
              return void(Tk = setTimeout((() => {
                Sk({
                  type: "hold"
                })
              }), cR));
            case "release":
              return void dk(!1);
            case "pickUp":
              return lR.d.play("badgePickedUp"), Ak = function(kk) {
                var Rk, jk;
                const rk = null !== (Rk = kk.querySelector(".AchievementIcon")) && void 0 !== Rk ? Rk : kk,
                  Yk = document.createElement("div");
                Yk.className = "AchievementShowcaseTouchDragBadge", Yk.style.fontSize = getComputedStyle(kk).fontSize, Yk.append(rk.cloneNode(!0)), (null !== (jk = kk.closest(".AchievementCabinetView")) && void 0 !== jk ? jk : document.body).append(Yk);
                const Qk = Yk.getBoundingClientRect();
                return {
                  height: Qk.height,
                  moveTo: (kk, Rk) => {
                    Yk.style.transform = `translate(${kk-Qk.left-Qk.width/2}px, ${Rk-Qk.top-Qk.height/2}px)`
                  },
                  remove: () => {
                    Yk.remove()
                  }
                }
              }(Rk), Qk().pickUp(jk), Bk(kk.x, kk.y), void(yk = requestAnimationFrame((kk => {
                Uk = kk, Ik(kk)
              })));
            case "drag":
              return Ek = kk.moved, void Bk(kk.x, kk.y);
            case "drop": {
              Ck = {
                x: kk.x,
                y: kk.y
              };
              const Rk = bk();
              return dk(!0), void Qk().drop(jk, Rk)
            }
            case "cancel":
              return dk(!0), void Qk().cancel();
            case "tap":
              return dk(!1), Qk().cancel(), Rk.click(), void KR(Rk)
          }
        },
        Sk = kk => {
          const Rk = function(kk, Rk) {
            switch (Rk.type) {
              case "press": {
                if ("idle" !== kk.phase) return bR(kk, DR);
                const {
                  pointerId: jk,
                  x: rk,
                  y: Yk
                } = Rk;
                return bR({
                  phase: "pending",
                  pointerId: jk,
                  startX: rk,
                  startY: Yk,
                  x: rk,
                  y: Yk
                }, {
                  type: "wait"
                })
              }
              case "pointerDown":
                return "idle" === kk.phase || Rk.pointerId === kk.pointerId ? bR(kk, DR) : BR(kk);
              case "move": {
                if ("idle" === kk.phase || Rk.pointerId !== kk.pointerId) return bR(kk, DR);
                const {
                  x: jk,
                  y: rk
                } = Rk;
                if ("pending" === kk.phase) return IR(kk, jk, rk) ? BR(kk) : bR({
                  ...kk,
                  x: jk,
                  y: rk
                }, DR);
                const Yk = kk.moved || IR(kk, jk, rk);
                return bR({
                  ...kk,
                  moved: Yk
                }, {
                  type: "drag",
                  x: jk,
                  y: rk,
                  moved: Yk
                })
              }
              case "hold":
                return "pending" !== kk.phase ? bR(kk, DR) : bR({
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
                return "idle" === kk.phase || Rk.pointerId !== kk.pointerId ? bR(kk, DR) : "pending" === kk.phase ? bR(LR, {
                  type: "release"
                }) : bR(LR, kk.moved || IR(kk, Rk.x, Rk.y) ? {
                  type: "drop",
                  x: Rk.x,
                  y: Rk.y
                } : {
                  type: "tap"
                });
              case "cancel":
                return "idle" === kk.phase || void 0 !== Rk.pointerId && Rk.pointerId !== kk.pointerId ? bR(kk, DR) : BR(kk)
            }
          }(ck, kk);
          ck = Rk.state, lk(Rk.effect)
        },
        {
          signal: qk
        } = Lk;
      return window.addEventListener("pointerdown", (kk => {
        Sk({
          type: "pointerDown",
          pointerId: kk.pointerId
        })
      }), {
        capture: !0,
        signal: qk
      }), window.addEventListener("pointermove", (kk => {
        Sk({
          type: "move",
          pointerId: kk.pointerId,
          x: kk.clientX,
          y: kk.clientY
        })
      }), {
        signal: qk
      }), window.addEventListener("pointerup", (kk => {
        Sk({
          type: "up",
          pointerId: kk.pointerId,
          x: kk.clientX,
          y: kk.clientY
        })
      }), {
        signal: qk
      }), window.addEventListener("pointercancel", (kk => {
        Sk({
          type: "cancel",
          pointerId: kk.pointerId
        })
      }), {
        signal: qk
      }), window.addEventListener("contextmenu", (kk => {
        kk.preventDefault()
      }), {
        capture: !0,
        signal: qk
      }), window.addEventListener("visibilitychange", (() => {
        document.hidden && Sk({
          type: "cancel"
        })
      }), {
        signal: qk
      }), window.addEventListener("blur", (() => {
        Sk({
          type: "cancel"
        })
      }), {
        signal: qk
      }), Sk({
        type: "press",
        pointerId: kk.pointerId,
        x: kk.clientX,
        y: kk.clientY
      }), {
        dispatch: Sk,
        dragging: () => "dragging" === ck.phase
      }
    }

    function pR(kk, Rk, jk) {
      const [Yk, Qk] = (0, rk.useState)(null), [wk, Tk] = (0, rk.useState)(null), [ck, yk] = (0, rk.useState)((() => window.matchMedia("(pointer: fine)").matches)), Uk = (0, rk.useRef)(void 0), Ak = (0, rk.useCallback)((() => {
        clearTimeout(Uk.current), Qk(null), Tk(null)
      }), []), Ck = function(kk, Rk) {
        const jk = (0, rk.useRef)(Rk);
        jk.current = Rk;
        const Yk = (0, rk.useRef)(null),
          Qk = (0, rk.useCallback)((() => {
            var kk;
            null === (kk = Yk.current) || void 0 === kk || kk.dispatch({
              type: "cancel"
            })
          }), []);
        (0, rk.useEffect)((() => Qk), [Qk]);
        const wk = (0, rk.useRef)({
          swiped: !1,
          lastScrollAt: -1 / 0
        });
        (0, rk.useEffect)((() => {
          const Rk = kk.current;
          if (null === Rk) return;
          const jk = new AbortController,
            {
              signal: rk
            } = jk;
          return Rk.addEventListener("scroll", (() => {
            wk.current.lastScrollAt = performance.now()
          }), {
            passive: !0,
            signal: rk
          }), Rk.addEventListener("pointercancel", (() => {
            wk.current.swiped = !0
          }), {
            signal: rk
          }), window.addEventListener("pointerup", (() => {
            wk.current.swiped = !1
          }), {
            signal: rk
          }), () => {
            jk.abort()
          }
        }), [kk]);
        const Tk = (0, rk.useCallback)((kk => {
            var Rk;
            null !== (Rk = Yk.current) && void 0 !== Rk && Rk.dragging() && kk.cancelable && kk.preventDefault()
          }), []),
          ck = (0, rk.useCallback)((kk => {
            null === kk || void 0 === kk || kk.addEventListener("touchmove", Tk, {
              passive: !1
            })
          }), [Tk]);
        return {
          press: (0, rk.useCallback)(((Rk, rk, Qk) => {
            if (!Rk.isPrimary || null !== Yk.current) return;
            if (wk.current.swiped && performance.now() - wk.current.lastScrollAt < qR) return;
            const ck = aR(Rk, rk, Qk, kk.current, Tk, (() => jk.current), (() => {
              Yk.current === ck && (Yk.current = null)
            }));
            Yk.current = ck
          }), [kk, Tk]),
          cancel: Qk,
          scrollBlocker: ck
        }
      }(jk, {
        pickUp: Qk,
        over: (Rk, jk) => {
          Tk(null !== jk && null !== TR(kk, Rk, jk) ? jk : null)
        },
        drop: (jk, rk) => {
          const Yk = null === rk ? null : TR(kk, jk, rk);
          Ak(), null !== Yk && (null === Rk || void 0 === Rk || Rk(Yk))
        },
        cancel: Ak
      }), Ek = kk.join("\n"), {
        cancel: Gk
      } = Ck;
      (0, rk.useEffect)((() => {
        Gk(), clearTimeout(Uk.current), Qk(null), Tk(null)
      }), [Ek, Gk]);
      const Lk = Rk => null === Yk ? null : TR(kk, Yk, Rk),
        Dk = kk => ({
          [GR]: dR(kk),
          onDragOver: Rk => {
            Rk.currentTarget.contains(Rk.target) && (Rk.stopPropagation(), null !== Lk(kk) ? (Rk.preventDefault(), Rk.dataTransfer.dropEffect = "move", Tk(kk)) : Tk(null))
          },
          onDragLeave: Rk => {
            (function(kk) {
              const {
                relatedTarget: Rk,
                currentTarget: jk,
                clientX: rk,
                clientY: Yk
              } = kk;
              if (Rk instanceof Node) return !jk.contains(Rk);
              const Qk = jk.getBoundingClientRect();
              return rk < Qk.left || rk >= Qk.right || Yk < Qk.top || Yk >= Qk.bottom
            })(Rk) && Tk((Rk => Rk === kk ? null : Rk))
          },
          onDrop: jk => {
            jk.preventDefault(), jk.stopPropagation();
            const rk = Lk(kk);
            Ak(), null !== rk && (null === Rk || void 0 === Rk || Rk(rk))
          }
        }),
        {
          press: bk,
          scrollBlocker: Bk
        } = Ck,
        Ik = (0, rk.useCallback)((kk => ({
          ref: Bk,
          draggable: ck,
          onPointerDown: Rk => {
            yk("mouse" === Rk.pointerType), "mouse" !== Rk.pointerType && bk(Rk.nativeEvent, Rk.currentTarget, kk)
          },
          onDragStart: Rk => {
            ! function(kk) {
              kk.dataTransfer.effectAllowed = "move", kk.dataTransfer.setData("text/plain", "")
            }(Rk), clearTimeout(Uk.current), Uk.current = setTimeout((() => {
              Qk(kk)
            }))
          },
          onDragEnd: Ak
        })), [Bk, ck, bk, Ak]),
        dk = (0, rk.useMemo)((() => {
          const kk = new WeakMap;
          return Rk => {
            let jk = kk.get(Rk);
            return void 0 === jk && (jk = Ik({
              from: "shelf",
              badge: Rk
            }), kk.set(Rk, jk)), jk
          }
        }), [Ik]);
      return {
        shelfBadge: kk => null !== Rk && null !== kk.face.unlockedAt ? dk(kk) : void 0,
        slot: (kk, jk) => ({
          props: null === Rk ? {} : {
            ...jk ? Ik({
              from: "showcase",
              index: kk
            }) : {},
            ...Dk(kk)
          },
          dragged: "showcase" === (null === Yk || void 0 === Yk ? void 0 : Yk.from) && Yk.index === kk,
          target: null !== Lk(kk),
          over: wk === kk
        }),
        row: () => null === Rk ? {} : {
          [GR]: dR("row"),
          onDragOver: kk => {
            kk.stopPropagation(), Tk(null)
          },
          onDrop: kk => {
            kk.stopPropagation()
          }
        },
        off: () => null === Rk ? {} : Dk("off")
      }
    }
    const zR = "(max-width: 600px), (orientation: portrait) and (max-width: 700px)",
      FR = .6,
      HR = 120,
      ZR = "creatorGames";

    function oR(kk, Rk) {
      return Rk.offsetHeight + (parseFloat(getComputedStyle(kk).rowGap) || 0)
    }

    function tR(kk) {
      let {
        snapshot: Rk,
        context: jk,
        openOnKey: Qk = null,
        tabsInMenuBar: Lk
      } = kk;
      const {
        t: Dk
      } = (0, yk.D)(), [bk, Bk] = (0, rk.useState)(null), Ik = (0, rk.useRef)(null), dk = (0, rk.useRef)(null), lk = (0, rk.useRef)(null), Sk = (0, rk.useRef)(null), qk = (0, rk.useRef)(null), nk = (0, rk.useRef)(null), Kk = (0, Jk.t)(Rk.shown.sets), ak = (0, rk.useMemo)((() => (0, Gk.l)(Rk, Kk)), [Rk, Kk]), pk = ak.map((kk => kk.scope)).join(), zk = void 0 === Rk.otherPlayer || null !== jk.saveShowcase, Hk = function(kk, Rk) {
        const [jk, Yk] = (0, rk.useState)(null), Qk = Rk && !1 !== jk, {
          cabinet: wk,
          column: Tk,
          showcase: ck,
          shelves: yk
        } = kk;
        (0, rk.useLayoutEffect)((() => {
          const kk = wk.current,
            Rk = Tk.current,
            jk = ck.current;
          if (null === kk || null === Rk || null === jk) return;
          const rk = () => {
            const rk = window.matchMedia(zR).matches ? kk.clientHeight * FR : 0;
            Yk(Rk.clientHeight - rk - oR(Rk, jk) >= HR)
          };
          rk();
          const Qk = new ResizeObserver(rk);
          return Qk.observe(Rk), Qk.observe(jk), () => {
            Qk.disconnect()
          }
        }), [wk, Tk, ck, Qk]);
        const Uk = (0, rk.useRef)(null);
        return (0, rk.useLayoutEffect)((() => {
          if (null === jk) return;
          const kk = Uk.current;
          if (Uk.current = Qk, !1 !== kk || !Qk) return;
          const Rk = Tk.current,
            rk = ck.current,
            Yk = yk.current,
            wk = null === Yk || void 0 === Yk ? void 0 : Yk.querySelector(".AchievementCabinetBadge.Picked");
          if (Rk && rk && Yk && wk) {
            const kk = wk.getBoundingClientRect(),
              jk = Yk.getBoundingClientRect().top - kk.top;
            jk > 0 && jk < oR(Rk, rk) + kk.height && (Yk.scrollTop -= jk)
          }
        }), [Tk, ck, yk, Qk, jk]), Qk
      }({
        cabinet: qk,
        column: lk,
        showcase: Sk,
        shelves: Ik
      }, zk && Rk.showcase.length > 0), Zk = (0, rk.useMemo)((() => (0, Jk.j)(Rk, Kk)), [Rk, Kk]), {
        after: tk
      } = (0, Ck.g)(Ik, "y", `${pk}|${Hk}|${Zk.length>0}`), {
        saveShowcase: Xk
      } = jk, vk = (0, Nk.i)(), fk = pR(Rk.showcase, Xk && !vk ? kk => {
        Xk(kk).catch((kk => {
          console.warn("Couldn't save the achievement showcase", kk)
        }))
      } : null, Ik), Vk = (0, rk.useMemo)((() => ak.map((kk => ({
        set: kk,
        badges: (0, Gk.s)(Rk, kk, Kk),
        summary: (0, Ok.u)(Rk, kk, Kk),
        retiresAtMs: (0, Jk.r)(kk)
      })))), [Rk, ak, Kk]), uk = (0, rk.useMemo)((() => [...Vk, ...Zk].flatMap((kk => kk.badges))), [Vk, Zk]), [Pk] = (0, rk.useState)((() => null !== Qk && (0, Gk.g)(uk, Qk) ? Qk : null)), [mk, hk] = (0, rk.useState)((() => {
        const kk = null === Pk ? null : (0, Gk.g)(uk, Pk);
        return null === Pk || null === kk || kk.face.key === Pk ? null : {
          badgeKey: kk.key,
          tierKey: Pk
        }
      })), [gk, ek] = (0, rk.useState)(null !== Pk), [Wk, jR] = (0, rk.useState)((() => ({
        withRecord: Rk.hasRecord,
        key: null !== Pk && void 0 !== Pk ? Pk : (0, Gk.q)(Rk, Vk[0].badges)
      })));
      !Wk.withRecord && Rk.hasRecord && jR({
        withRecord: !0,
        key: null !== Pk && void 0 !== Pk ? Pk : (0, Gk.q)(Rk, Vk[0].badges)
      }), (0, rk.useEffect)((() => {
        if (null === Pk) return;
        const kk = requestAnimationFrame((() => {
          var kk;
          const Rk = null === (kk = Ik.current) || void 0 === kk ? void 0 : kk.querySelector(".AchievementCabinetBadge.Picked");
          null === Rk || void 0 === Rk || Rk.scrollIntoView({
            block: window.matchMedia(zR).matches ? "start" : "nearest"
          })
        }));
        return () => {
          cancelAnimationFrame(kk)
        }
      }), []);
      const YR = null !== bk && void 0 !== bk ? bk : Wk.key,
        wR = null === YR ? null : (0, Gk.g)(uk, YR),
        TR = (0, rk.useCallback)(((kk, Rk) => {
          Bk(kk), hk(null), ek(!0), null !== Rk && window.matchMedia(zR).matches && requestAnimationFrame((() => {
            var kk;
            !0 === (null === (kk = (0, Uk.n)()) || void 0 === kk ? void 0 : kk.badgePickScrollsOnlyUnderSheet) ? function(kk, Rk) {
              const jk = null === Rk || void 0 === Rk ? void 0 : Rk.querySelector(".AchievementCabinetDetail");
              if (!Rk || !jk) return void console.warn("Achievement cabinet: no sheet to lift the picked badge clear of");
              const rk = Rk.getBoundingClientRect().bottom - jk.offsetHeight,
                Yk = kk.getBoundingClientRect().bottom + 8 - rk;
              var Qk;
              Yk > 0 && (null === (Qk = kk.closest(".AchievementCabinetShelves")) || void 0 === Qk || Qk.scrollBy({
                top: Yk,
                behavior: "smooth"
              }))
            }(Rk, qk.current) : Rk.scrollIntoView({
              block: "start",
              behavior: "smooth"
            })
          }))
        }), []),
        cR = Vk.map((kk => {
          let {
            set: Rk,
            summary: jk
          } = kk;
          return {
            value: Rk.scope,
            icon: jk.mastered ? "crown" : Rk.scope === Tk.V ? "user" : "gamepad",
            label: (0, ik.v)(Dk, Rk.scope)
          }
        }));
      (0, QR.g)(Rk).length > 0 && cR.push({
        value: ZR,
        icon: "hammer",
        label: Dk("achievements:creatorGames")
      });
      const yR = (0, Ek.d)({
          pages: cR.map((kk => kk.value)),
          bodyRef: Ik,
          innerRef: dk,
          tabsRef: nk,
          mountedCount: cR.length,
          lastMounted: null
        }),
        UR = kk => {
          if (kk !== ZR) {
            var Rk, jk;
            const rk = Vk.find((Rk => Rk.set.scope === kk)).badges,
              Yk = null !== (Rk = (0, Gk.o)(rk)) && void 0 !== Rk ? Rk : null === (jk = rk[0]) || void 0 === jk ? void 0 : jk.key;
            Yk && (Bk(Yk), hk(null))
          }(0, Yk.flushSync)((() => {
            ek(!1)
          })), yR.jumpTo(kk)
        },
        AR = zk && (0, Fk.jsxs)("div", {
          ...fk.row(),
          ref: Sk,
          className: "AchievementCabinetShowcase",
          children: [Array.from({
            length: ck.h
          }, ((kk, jk) => {
            const rk = jk < Rk.showcase.length ? (0, Ok.g)(Rk, Rk.showcase[jk]) : null,
              Yk = fk.slot(jk, null !== rk),
              Qk = {
                ...Yk.props,
                className: wk()("AchievementCabinetShowcaseSlot", {
                  Dragged: Yk.dragged,
                  DropTarget: Yk.target,
                  DropOver: Yk.over
                })
              };
            return rk ? (0, Fk.jsx)("button", {
              ...Qk,
              type: "button",
              onClick: kk => {
                TR(rk.key, Hk ? null : kk.currentTarget)
              },
              children: (0, Fk.jsx)(xk.c, {
                scope: rk.scope,
                id: rk.id,
                locked: !1
              })
            }, jk) : (0, Fk.jsx)("span", {
              ...Qk
            }, jk)
          })), (0, Fk.jsx)("span", {
            className: "AchievementCabinetShowcaseLabel",
            children: Dk("achievements:showcaseLabel")
          })]
        });
      return (0, Fk.jsxs)("div", {
        ref: qk,
        className: wk()("AchievementCabinetView", {
          SheetOpen: gk && null !== wR
        }),
        children: [!Lk && (0, Fk.jsx)(rR, {
          tabs: cR,
          onPick: UR
        }), (0, Fk.jsxs)("div", {
          className: "AchievementCabinetPanes",
          children: [(0, Fk.jsxs)("div", {
            ...fk.off(),
            ref: lk,
            className: "AchievementCabinetShelvesColumn",
            children: [Hk && AR, (0, Fk.jsx)("div", {
              ...yR.scrollerProps,
              ref: Ik,
              className: wk()("AchievementCabinetShelves", {
                MoreBelow: tk
              }),
              children: (0, Fk.jsxs)("div", {
                ref: dk,
                className: "AchievementCabinetShelvesInner",
                children: [Lk && (0, Fk.jsx)(Ak.e, {
                  tabs: cR,
                  value: yR.lit,
                  ariaLabel: Dk("achievements:tab"),
                  reselectable: !0,
                  onChange: UR,
                  rowRef: nk
                }), !Hk && AR, Vk.map((kk => {
                  let {
                    set: rk,
                    badges: Yk,
                    summary: Qk,
                    retiresAtMs: wk
                  } = kk;
                  return (0, Fk.jsx)(Mk, {
                    snapshot: Rk,
                    set: rk,
                    badges: Yk,
                    summary: Qk,
                    retiresAtMs: wk,
                    nowMs: Kk,
                    rarities: jk.rarities,
                    picked: wR,
                    onPick: TR,
                    dragProps: fk.shelfBadge,
                    sectionRef: yR.sectionRef(rk.scope)
                  }, rk.scope)
                })), Zk.length > 0 && (0, Fk.jsx)(kR, {
                  groups: Zk,
                  rarities: jk.rarities,
                  picked: wR,
                  onPick: TR,
                  dragProps: fk.shelfBadge
                }), (0, Fk.jsx)("div", {
                  ref: yR.sectionRef(ZR),
                  children: (0, Fk.jsx)(RR.e, {
                    snapshot: Rk
                  })
                }), (0, Fk.jsx)("div", {
                  className: "AchievementCabinetSheetSpace"
                })]
              })
            })]
          }), wR && (0, Fk.jsx)(sk, {
            badge: wR,
            snapshot: Rk,
            context: jk,
            shownKey: (null === mk || void 0 === mk ? void 0 : mk.badgeKey) === wR.key ? mk.tierKey : null,
            onShowTier: kk => {
              hk({
                badgeKey: wR.key,
                tierKey: kk
              })
            },
            onClose: () => {
              ek(!1)
            },
            nowMs: Kk
          }, wR.key)]
        })]
      })
    }
  },
  44692: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Ak,
      d: () => Uk,
      f: () => yk
    });
    var rk = jk(76),
      Yk = jk(1528),
      Qk = jk(1970),
      wk = jk(44382),
      Tk = jk(41826),
      ck = jk(1413);

    function yk(kk) {
      const [Rk, jk] = (0, rk.useState)(null), [Yk, Qk] = (0, rk.useState)(null);
      return {
        claiming: Rk === kk,
        failed: Yk === kk,
        send: Rk => {
          jk(kk), Qk(null), Rk().catch((Rk => {
            console.warn("Couldn't claim achievements", Rk), Qk(kk)
          })).finally((() => {
            jk((Rk => Rk === kk ? null : Rk))
          }))
        }
      }
    }

    function Uk(kk) {
      let {
        badge: Rk,
        claims: jk,
        className: rk,
        failedClassName: Uk
      } = kk;
      const {
        t: Ak,
        selectedLanguage: Ck
      } = (0, Yk.D)(), Ek = yk(Rk.key), Gk = (0, wk.j)(Rk);
      return Gk ? Gk.here ? (0, ck.jsxs)(ck.Fragment, {
        children: [(0, ck.jsx)(Qk.j, {
          className: rk,
          disabled: Ek.claiming,
          onClick: () => {
            Ek.send((() => jk.claim(Gk.keys)))
          },
          children: [Ak("achievements:claim"), ...(0, Tk.G)(Ak, Ck.code, Gk.xp, Gk.rewards)].join(" \xb7 ")
        }), Ek.failed && (0, ck.jsx)("span", {
          className: Uk,
          children: Ak("achievements:claimFailed")
        })]
      }) : (0, ck.jsx)(Qk.j, {
        className: rk,
        disabled: !0,
        children: Ak("achievements:claimIn", {
          game: (0, Tk.v)(Ak, Rk.face.scope)
        })
      }) : null
    }

    function Ak(kk) {
      let {
        snapshot: Rk,
        claims: jk,
        className: rk,
        failedClassName: wk
      } = kk;
      const {
        t: Tk,
        selectedLanguage: Uk
      } = (0, Yk.D)(), Ak = yk("all"), Ck = Rk.claimable.length;
      return 0 === Ck ? null : (0, ck.jsxs)(ck.Fragment, {
        children: [(0, ck.jsx)(Qk.j, {
          className: rk,
          disabled: Ak.claiming,
          analyticsClick: {
            id: "achievements.claim_all",
            value: String(Ck)
          },
          onClick: () => {
            Ak.send(jk.claimAll)
          },
          children: Tk("achievements:claimAll", {
            count: Ck.toLocaleString(Uk.code)
          })
        }), Ak.failed && (0, ck.jsx)("span", {
          className: wk,
          children: Tk("achievements:claimFailed")
        })]
      })
    }
  },
  44702: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Lk,
      f: () => Ek
    });
    jk(44370);
    var rk = jk(76),
      Yk = jk(1383),
      Qk = jk.n(Yk),
      wk = jk(1528),
      Tk = jk(1606),
      ck = jk(38625),
      yk = jk(44364),
      Uk = jk(41826),
      Ak = jk(44705),
      Ck = jk(1413);

    function Ek() {
      const {
        t: kk
      } = (0, wk.D)();
      return (0, Ck.jsx)("span", {
        className: "AchievementUnverifiedBadge",
        title: kk("achievements:unverifiedHint"),
        children: kk("achievements:unverified")
      })
    }

    function Gk(kk) {
      let {
        snapshot: Rk
      } = kk;
      const {
        t: jk,
        selectedLanguage: rk
      } = (0, wk.D)(), Yk = rk.code, Tk = (0, Ak.g)(Rk);
      return (0, Ck.jsxs)("div", {
        className: "AchievementCreatorGames",
        children: [(0, Ck.jsx)("p", {
          className: "AchievementCreatorGamesNotice",
          children: 0 === Tk.length ? jk("achievements:creatorGamesEmpty") : jk((0, Uk.V)() ? "achievements:creatorGamesNotice" : "achievements:creatorGamesNoticeNoXp")
        }), Tk.map((kk => (0, Ck.jsxs)("section", {
          className: Qk()("AchievementCreatorGame", {
            Current: kk.current
          }),
          children: [(0, Ck.jsxs)("div", {
            className: "AchievementCreatorGameHeading",
            children: [(0, Ck.jsx)("span", {
              className: "AchievementCreatorGameName",
              children: kk.name
            }), (0, Ck.jsx)(Ek, {}), (0, Ck.jsx)("span", {
              className: "AchievementCreatorGameCount",
              children: null === kk.total ? jk("achievements:creatorUnlockedCount", {
                count: kk.unlocked.toLocaleString(Yk)
              }) : jk("achievements:unlockedCount", {
                unlocked: kk.unlocked.toLocaleString(Yk),
                total: kk.total.toLocaleString(Yk)
              })
            })]
          }), kk.achievements.map((kk => (0, Ck.jsx)(Dk, {
            view: kk
          }, kk.key)))]
        }, kk.scope)))]
      })
    }
    const Lk = (0, rk.memo)((function(kk) {
      let {
        snapshot: Rk
      } = kk;
      const {
        t: jk
      } = (0, wk.D)();
      return 0 === (0, Ak.g)(Rk).length ? null : (0, Ck.jsxs)("section", {
        className: "AchievementCreatorGamesSection",
        children: [(0, Ck.jsx)("h3", {
          className: "AchievementCreatorGamesSectionTitle",
          children: jk("achievements:creatorGames")
        }), (0, Ck.jsx)(Gk, {
          snapshot: Rk
        })]
      })
    }));

    function Dk(kk) {
      let {
        view: Rk
      } = kk;
      const {
        t: jk,
        selectedLanguage: rk
      } = (0, wk.D)(), Yk = null === Rk.unlockedAt;
      return (0, Ck.jsxs)(Tk.b, {
        level: 2,
        surface: Yk ? "panel" : "card",
        className: Qk()("AchievementRow", {
          Locked: Yk
        }),
        children: [(0, Ck.jsx)(ck.c, {
          className: "AchievementRowIcon",
          scope: Rk.scope,
          id: Rk.id,
          locked: Yk
        }), (0, Ck.jsxs)("div", {
          className: "AchievementRowBody",
          children: [(0, Ck.jsx)("span", {
            className: "AchievementRowTitle",
            children: Rk.title
          }), (0, Ck.jsx)("span", {
            className: "AchievementRowDescription",
            children: Rk.description
          }), (0, Ck.jsxs)("div", {
            className: "AchievementRowMeta",
            children: [Rk.progress && (0, Ck.jsx)(yk.c, {
              value: Rk.progress.value,
              target: Rk.progress.target
            }), null !== Rk.unlockedAt && (0, Ck.jsx)("span", {
              children: jk("achievements:unlockedOn", {
                date: (0, Uk.e)(rk.code, Rk.unlockedAt)
              })
            })]
          })]
        })]
      })
    }
  },
  44711: (kk, Rk, jk) => {
    jk.d(Rk, {
      b: () => Uk
    });
    var rk = jk(1383),
      Yk = jk.n(rk),
      Qk = jk(41436),
      wk = jk(1528),
      Tk = jk(1867),
      ck = jk(41826),
      yk = jk(1413);

    function Uk(kk) {
      let {
        level: Rk,
        totalXp: jk,
        wide: rk = !1
      } = kk;
      const {
        t: Uk,
        selectedLanguage: Ak
      } = (0, wk.D)();
      if (!Qk.e) return null;
      const Ck = Ak.code,
        Ek = (0, ck.R)(Uk, Ck, Rk);
      let Gk;
      return rk ? Gk = Ek : void 0 !== jk && (Gk = Uk("achievements:xp", {
        xp: jk.toLocaleString(Ck)
      })), (0, yk.jsxs)("div", {
        className: Yk()("AchievementLevelChip", {
          Wide: rk
        }),
        title: Ek,
        children: [(0, yk.jsxs)("span", {
          className: "AchievementLevelChipBadge",
          style: {
            color: (0, Qk.j)(Rk.level)
          },
          children: [(0, yk.jsx)(Tk.e, {
            name: "trophy"
          }), Uk("achievements:accountLevel", {
            level: Rk.level.toLocaleString(Ck)
          })]
        }), (rk || void 0 !== Gk) && (0, yk.jsxs)("span", {
          className: "AchievementLevelChipBody",
          children: [rk && (0, yk.jsx)("span", {
            className: "AchievementLevelChipBar",
            children: (0, yk.jsx)("span", {
              className: "AchievementLevelChipFill",
              style: {
                width: 100 * Rk.xpIntoLevel / Rk.xpForNextLevel + "%"
              }
            })
          }), void 0 !== Gk && (0, yk.jsx)("span", {
            className: "AchievementLevelChipText",
            children: Gk
          })]
        })]
      })
    }
  },
  44725: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => ck
    });
    const rk = 64;
    var Yk = jk(2015),
      Qk = jk(1463),
      wk = jk(5323),
      Tk = jk(41837);
    async function ck(kk) {
      const Rk = await Qk.userContextManager.getCurrentUserContext(),
        jk = [];
      try {
        for (let Qk = 0; Qk < kk.length; Qk += rk) {
          const Tk = {
              achKeys: kk.slice(Qk, Qk + rk)
            },
            ck = await Yk.d.makeSocialApiRequest("/social/claim-achievements", Rk, Tk, {
              retries: 0
            });
          if (jk.push(...ck.achClaimed), ck.achPass) {
            const {
              achPassSeasonId: kk,
              achPassXp: jk,
              achPassGainedXp: rk
            } = ck.achPass;
            wk.e.noteClaimedXp(Rk, kk, jk, rk)
          }
        }
      } finally {
        (0, Tk.c)()
      }
      return jk
    }
  },
  44700: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Ak,
      i: () => Uk
    });
    var rk = jk(76),
      Yk = jk(2015),
      Qk = jk(1463),
      wk = jk(41837);
    let Tk = 0;
    const ck = new Set;

    function yk(kk) {
      Tk = kk;
      for (const Rk of ck) Rk()
    }

    function Uk() {
      const [kk, Rk] = (0, rk.useState)(Tk > 0);
      return (0, rk.useEffect)((() => {
        const kk = () => {
          Rk(Tk > 0)
        };
        return kk(), ck.add(kk), () => {
          ck.delete(kk)
        }
      }), []), kk
    }
    async function Ak(kk) {
      yk(Tk + 1);
      try {
        const Rk = {
            achKeys: [...kk]
          },
          jk = await Yk.d.makeSocialApiRequest("/social/set-achievement-showcase", await Qk.userContextManager.getCurrentUserContext(), Rk, {
            retries: 0
          });
        return (0, wk.c)(), jk.achShowcase
      } finally {
        yk(Tk - 1)
      }
    }
  },
  44705: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => wk,
      g: () => Qk
    });
    var rk = jk(4484);

    function Yk(kk, Rk) {
      let jk = 0;
      for (const Qk in kk.unlocks) {
        var Yk;
        (null === (Yk = (0, rk.i)(Qk)) || void 0 === Yk ? void 0 : Yk.scope) === Rk && jk++
      }
      return jk
    }

    function Qk(kk) {
      const {
        creatorSet: Rk
      } = kk, jk = [];
      if (Rk) {
        const {
          scope: Qk,
          name: wk
        } = Rk.game, Tk = Rk.achievements.map((Rk => {
          const jk = (0, rk.g)(Qk, Rk.id),
            Yk = Object.hasOwn(kk.unlocks, jk) ? kk.unlocks[jk] : null,
            wk = Object.hasOwn(kk.counters, jk) ? kk.counters[jk] : 0;
          return {
            key: jk,
            scope: Qk,
            id: Rk.id,
            title: Rk.title,
            description: Rk.description,
            unlockedAt: Yk,
            progress: null === Yk && void 0 !== Rk.target ? {
              value: Math.min(wk, Rk.target),
              target: Rk.target
            } : null
          }
        }));
        jk.push({
          scope: Qk,
          name: wk,
          current: !0,
          unlocked: Yk(kk, Qk),
          total: Tk.length,
          achievements: [...Tk.filter((kk => null !== kk.unlockedAt)), ...Tk.filter((kk => null === kk.unlockedAt))]
        })
      }
      for (const rk of kk.creatorGames) rk.scope !== (null === Rk || void 0 === Rk ? void 0 : Rk.game.scope) && jk.push({
        scope: rk.scope,
        name: rk.name,
        current: !1,
        unlocked: Yk(kk, rk.scope),
        total: null,
        achievements: []
      });
      return jk
    }

    function wk(kk, Rk) {
      const jk = (0, rk.i)(Rk);
      if (!jk || !(0, rk.h)(jk.scope)) return null;
      const [Yk] = Qk(kk), wk = null !== Yk && void 0 !== Yk && Yk.current && Yk.scope === jk.scope ? Yk.achievements.find((kk => kk.key === Rk)) : void 0;
      return wk ? {
        ...wk,
        gameName: Yk.name
      } : null
    }
  },
  44698: (kk, Rk, jk) => {
    jk.d(Rk, {
      e: () => Uk,
      h: () => ck
    });
    var rk = jk(76),
      Yk = jk(2015),
      Qk = jk(1454);
    const wk = 6e4;
    let Tk = null;

    function ck() {
      const {
        userContext: kk,
        isUserContextUpdating: Rk
      } = (0, Qk.d)(), [jk, ck] = (0, rk.useState)(null);
      return (0, rk.useEffect)((() => {
        if (Rk) return;
        let jk = !0;
        return ck(null),
          function(kk, Rk) {
            var jk;
            if ((null === (jk = Tk) || void 0 === jk ? void 0 : jk.userContext) === kk && Rk - Tk.requestedAtMs < wk) return Tk.response;
            const rk = Yk.d.makeSocialApiRequest("/social/get-friends-achievements", kk, {}),
              Qk = {
                userContext: kk,
                response: rk,
                requestedAtMs: Rk
              };
            return Tk = Qk, rk.catch((() => {
              Tk === Qk && (Tk = null)
            })), rk
          }(kk, Date.now()).then((kk => {
            jk && null !== kk.achHeld && ck(kk)
          })).catch((kk => {
            console.error("Failed to load friends' achievements", kk)
          })), () => {
            jk = !1
          }
      }), [Rk, kk]), jk
    }
    let yk = null;

    function Uk(kk, Rk) {
      if (yk) return yk(Rk);
      const jk = {
        achKey: Rk
      };
      return Yk.d.makeSocialApiRequest("/social/get-achievement-friends", kk, jk).then((kk => kk.achFriends))
    }
  },
  44720: (kk, Rk, jk) => {
    jk.d(Rk, {
      c: () => Uk,
      e: () => Ak,
      f: () => Ck
    });
    var rk = jk(76),
      Yk = jk(38636),
      Qk = jk(44318),
      wk = jk(44725),
      Tk = jk(44700),
      ck = jk(44390),
      yk = jk(44730);
    const Uk = {
        saveShowcase: Tk.e,
        claim: wk.d
      },
      Ak = {
        achAll: !0
      };

    function Ck(kk, Rk) {
      const [jk, wk] = (0, rk.useState)(null), Tk = (0, rk.useRef)(kk);
      (0, rk.useEffect)((() => {
        Tk.current = kk
      }), [kk]);
      const Uk = (0, yk.d)(),
        Ak = (0, rk.useMemo)((() => {
          var Rk;
          if (null === kk || void 0 === kk || !kk.achView || !kk.achAll) return null;
          const rk = (null === jk || void 0 === jk ? void 0 : jk.over) === kk ? jk : null,
            wk = null === (Rk = kk.achOwnClaimable) || void 0 === Rk ? void 0 : Rk.filter((kk => !(null !== rk && void 0 !== rk && rk.claimed.includes(kk))));
          let Tk;
          if (wk && kk.achOwnAll) Tk = function(kk, Rk, jk, rk) {
            var wk;
            const Tk = {
              ...Rk.achClaims
            };
            for (const Yk of Object.keys(Rk.achUnlocks)) Object.hasOwn(Tk, Yk) || jk.includes(Yk) || (Tk[Yk] = 0);
            return (0, Qk.d)({
              hasRecord: (null !== (wk = kk.achView.achXp) && void 0 !== wk ? wk : 0) > 0 || Object.keys(Rk.achUnlocks).length > 0,
              releasedScopes: kk.achReleasedScopes,
              scopes: [],
              rewardScopes: [],
              unlocks: Rk.achUnlocks,
              claims: Tk,
              counters: Rk.achCounters,
              showcase: kk.achView.achShowcase,
              creatorGames: [],
              creatorSet: null,
              companions: {}
            }, Yk.f, rk)
          }(kk, kk.achOwnAll, wk, Uk);
          else {
            const Rk = (0, ck.b)(kk.achView, kk.achAll, kk.achReleasedScopes);
            Tk = wk ? function(kk, Rk, jk) {
              const rk = {
                ...kk.claims
              };
              for (const Yk of Rk) delete rk[Yk];
              const Qk = Rk.filter((kk => Yk.f.givesClaimAt(kk, jk))),
                wk = Qk.filter((kk => Yk.f.isClaimableIn(kk, [])));
              return {
                ...kk,
                hasRecord: kk.xp > 0 || Object.keys(kk.unlocks).length > 0,
                claims: rk,
                unclaimed: Qk,
                claimable: wk
              }
            }(Rk, wk, Uk) : Rk
          }
          return null !== rk && void 0 !== rk && rk.showcase ? {
            ...Tk,
            showcase: rk.showcase
          } : Tk
        }), [kk, jk, Uk]);
      if (!Rk) return {
        snapshot: Ak,
        saveShowcase: null,
        claims: null
      };
      const Ck = kk => {
          const Rk = Tk.current;
          Rk && wk((jk => kk((null === jk || void 0 === jk ? void 0 : jk.over) === Rk ? jk : {
            over: Rk,
            showcase: null,
            claimed: []
          })))
        },
        Ek = async kk => {
          if (kk.length > 0) {
            const jk = await Rk.claim(kk);
            Ck((kk => ({
              ...kk,
              claimed: [...kk.claimed, ...jk]
            })))
          }
        };
      return {
        snapshot: Ak,
        saveShowcase: async kk => {
          const jk = await Rk.saveShowcase(kk);
          Ck((kk => ({
            ...kk,
            showcase: jk
          })))
        },
        claims: {
          claim: Ek,
          claimAll: () => {
            var kk;
            return Ek(null !== (kk = null === Ak || void 0 === Ak ? void 0 : Ak.claimable) && void 0 !== kk ? kk : [])
          }
        }
      }
    }
  },
  44730: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => wk
    });
    var rk = jk(76),
      Yk = jk(44357),
      Qk = jk(5119);

    function wk() {
      const [kk, Rk] = (0, rk.useState)(Qk.s);
      return (0, rk.useEffect)((() => (0, Yk.c)((() => {
        Rk((0, Qk.s)())
      }))), []), kk
    }
  },
  44684: (kk, Rk, jk) => {
    jk.d(Rk, {
      d: () => Yk
    });
    var rk = jk(76);

    function Yk(kk) {
      let {
        pages: Rk,
        bodyRef: jk,
        innerRef: Yk,
        tabsRef: Qk,
        mountedCount: wk,
        lastMounted: Tk,
        placeFocused: ck
      } = kk;
      const yk = (0, rk.useRef)(new Map),
        [Uk, Ak] = (0, rk.useState)(null),
        Ck = (0, rk.useRef)(Uk),
        Ek = (0, rk.useRef)(0),
        [Gk, Lk] = (0, rk.useState)(Rk[0]),
        Dk = null !== Uk && void 0 !== Uk ? Uk : Rk.includes(Gk) ? Gk : Rk[0],
        bk = (0, rk.useRef)(ck);
      bk.current = ck;
      const Bk = kk => {
          Ck.current = kk, Ak(kk)
        },
        Ik = kk => {
          var Rk;
          const rk = jk.current,
            Yk = yk.current.get(kk);
          void 0 !== Yk && (!0 !== (null === (Rk = bk.current) || void 0 === Rk ? void 0 : Rk.call(bk, Yk)) && (null === Yk.previousElementSibling ? rk.scrollTop = 0 : Yk.scrollIntoView({
            block: "start"
          })), Ek.current = rk.scrollTop)
        },
        dk = () => {
          null !== Ck.current && Ik(Ck.current)
        },
        lk = () => {
          const kk = jk.current,
            rk = kk.getBoundingClientRect().top,
            Yk = Rk.map((kk => {
              var Rk, jk;
              return (null !== (Rk = null === (jk = yk.current.get(kk)) || void 0 === jk ? void 0 : jk.getBoundingClientRect().top) && void 0 !== Rk ? Rk : 1 / 0) - rk
            })),
            Qk = null === Tk && kk.scrollTop + kk.clientHeight >= kk.scrollHeight - 1;
          Lk(Rk[function(kk, Rk) {
            if (Rk) return kk.length - 1;
            const jk = kk.findLastIndex((kk => kk <= 1));
            return Math.max(0, jk)
          }(Yk, Qk)])
        },
        Sk = () => {
          null !== Ck.current && (Bk(null), lk())
        };
      (0, rk.useLayoutEffect)((() => {
        null === Ck.current || Rk.includes(Ck.current) || Sk()
      })), (0, rk.useLayoutEffect)((() => {
        const kk = Ck.current;
        null !== kk && (null === Tk || Rk.indexOf(Tk) < Rk.indexOf(kk)) && Ik(kk)
      }), [wk]), (0, rk.useEffect)((() => {
        const kk = new ResizeObserver(dk);
        return kk.observe(jk.current), kk.observe(Yk.current), () => {
          kk.disconnect()
        }
      }), []);
      const qk = (0, rk.useRef)(new Map);
      return {
        lit: Dk,
        held: Uk,
        jumpTo: kk => {
          Bk(kk), Ik(kk)
        },
        placeHeld: dk,
        sectionRef: kk => {
          let Rk = qk.current.get(kk);
          return void 0 === Rk && (Rk = Rk => {
            Rk ? yk.current.set(kk, Rk) : yk.current.delete(kk)
          }, qk.current.set(kk, Rk)), Rk
        },
        scrollerProps: {
          onScroll: () => {
            null === Ck.current ? lk() : Math.abs(jk.current.scrollTop - Ek.current) > 1 && Sk()
          },
          onClick: kk => {
            var Rk;
            null !== (Rk = Qk.current) && void 0 !== Rk && Rk.contains(kk.target) || Sk()
          },
          onFocus: kk => {
            var Rk;
            const jk = null === Ck.current ? null : yk.current.get(Ck.current);
            !jk || jk.contains(kk.target) || null !== (Rk = Qk.current) && void 0 !== Rk && Rk.contains(kk.target) || Sk()
          }
        }
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);