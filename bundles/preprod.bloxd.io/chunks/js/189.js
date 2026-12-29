export const id = 189;
export const ids = [189];
export const modules = {
  10923: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Zk,
      f: () => ak
    });
    Ck(10929);
    var Xk = Ck(62),
      Sk = Ck(1510),
      Tk = Ck(1874),
      wk = Ck(1618),
      ik = Ck(1363),
      Gk = Ck.n(ik),
      Vk = Ck(2007),
      Yk = Ck(1917),
      dk = Ck(2019),
      uk = Ck(10932),
      Kk = Ck(10958),
      Qk = Ck(11033),
      Jk = Ck(11040),
      Pk = Ck(1884),
      xk = Ck(1402);

    function ck(kk) {
      let {
        className: ek
      } = kk;
      const {
        t: Ck
      } = (0, Sk.D)();
      return (0, xk.jsx)(Pk.g, {
        delayShow: 0,
        tapToggles: !0,
        tooltipInner: (0, xk.jsx)("div", {
          className: "CircleInfoTooltip",
          children: Ck("matchHistory:potgMeaning")
        }),
        children: (0, xk.jsx)("button", {
          type: "button",
          className: Gk()("PotgTerm", ek),
          "aria-label": Ck("matchHistory:potgMeaning"),
          children: Ck("matchHistory:potg")
        })
      })
    }
    var Ak = Ck(11044);

    function yk(kk) {
      let {
        save: ek,
        game: Ck,
        className: Xk
      } = kk;
      const {
        t: Tk
      } = (0, Sk.D)(), {
        view: wk
      } = ek;
      return (0, xk.jsxs)(Vk.g, {
        className: Gk()("SaveMatchButton", Xk, {
          Saved: wk.saved
        }),
        disabled: wk.disabled,
        loading: wk.loading,
        onClick: ek.save,
        analyticsClick: {
          id: "match_history.save",
          value: Ck
        },
        children: [(0, xk.jsx)(Yk.c, {
          name: "bookmark"
        }), " ", Tk(wk.saved ? "matchHistory:saved" : "matchHistory:save")]
      })
    }

    function Uk(kk) {
      let {
        source: ek,
        matchKey: Ck,
        entry: Tk,
        now: wk,
        goTo: ik
      } = kk;
      const {
        t: Gk
      } = (0, Sk.D)(), [Yk, uk] = (0, Xk.useState)({
        status: "loading"
      }), [Kk, Jk] = (0, Xk.useState)(0);
      return (0, Xk.useEffect)((() => {
        let kk = !1;
        return uk({
          status: "loading"
        }), ek.getReport(Ck).then((ek => {
          kk || uk({
            status: "loaded",
            view: ek
          })
        }), (ek => {
          kk || uk({
            status: (0, Qk.o)(ek) ? "gone" : "failed"
          })
        })), () => {
          kk = !0
        }
      }), [ek, Ck, Kk]), (0, xk.jsxs)("div", {
        className: "MatchReportScreen",
        children: ["loading" === Yk.status && (0, xk.jsx)("div", {
          className: "MatchReportCentred",
          children: (0, xk.jsx)(dk.b, {})
        }), "gone" === Yk.status && (0, xk.jsx)("div", {
          className: "MatchReportCentred SmallTextLight",
          children: Gk("matchHistory:matchGone")
        }), "failed" === Yk.status && (0, xk.jsxs)("div", {
          className: "MatchReportCentred SmallTextLight",
          children: [Gk("matchHistory:reportFailed"), (0, xk.jsx)(Vk.g, {
            onClick: () => {
              Jk(Kk + 1)
            },
            children: Gk("matchHistory:tryAgain")
          })]
        }), "loaded" === Yk.status && (0, xk.jsx)(Rk, {
          view: Yk.view,
          entry: Tk,
          now: wk,
          goTo: ik,
          saver: ek.saver
        })]
      })
    }

    function Rk(kk) {
      var ek;
      let {
        view: Ck,
        entry: Tk,
        now: wk,
        goTo: ik,
        saver: dk
      } = kk;
      const {
        t: Pk,
        selectedLanguage: Ak
      } = (0, Sk.D)(), yk = (0, Xk.useMemo)((() => (0, Qk.j)(Ck)), [Ck]), [Uk, Rk] = (0, Xk.useState)(!1), [pk, nk] = (0, Xk.useState)(!1), [fk, Zk] = (0, Xk.useState)(null), ak = (0, Qk.O)(Ck.key, null !== (ek = null === Tk || void 0 === Tk ? void 0 : Tk.savedKey) && void 0 !== ek ? ek : null, (0, Jk.o)()), qk = (0, Qk.L)(Ck.key, ak), bk = (0, Qk.m)(Ck.endedAt, null !== ak, wk) || (0, Kk.h)(qk), rk = null !== dk ? "matchHistory:replayExpiredCanSave" : "matchHistory:replayExpired", Mk = (0, Qk.w)(Ck.game), jk = [null === Mk ? Ck.game : Pk(Mk), (0, Sk.g)(Ak.code, "matchHistory:title", Ck.endedAt, {
        dateStyle: "medium",
        timeStyle: "short"
      }), (0, Qk.e)(Ck.lengthMs)].join(" \xb7 "), Lk = yk.advanced.length > 0, zk = (0, Qk.C)(Ck), hk = (0, Qk.t)(Ck) ? Vk.i : Vk.g, Dk = kk => {
        bk ? nk(!0) : ik((0, Qk.D)(qk, Ck.game, null === kk ? {
          from: "start",
          followEntityId: (0, Qk.y)(Ck)
        } : {
          from: "playOfTheGame",
          followEntityId: kk
        }))
      };
      return (0, xk.jsxs)(xk.Fragment, {
        children: [(0, xk.jsxs)("div", {
          className: Gk()("MatchReportHeader", `Result-${yk.result}`),
          children: [(0, xk.jsxs)("div", {
            className: "MatchReportTitle",
            children: [(0, xk.jsx)("div", {
              className: "MatchReportResult FullyFancyText",
              children: Pk(uk.d[yk.result])
            }), (0, xk.jsx)("div", {
              className: "MatchReportInfo SmallTextLight",
              children: jk
            }), null !== zk && (0, xk.jsxs)("div", {
              className: "MatchReportPotg SmallTextLight",
              children: [(0, xk.jsx)(Yk.c, {
                name: "trophy",
                className: "MatchReportPotgIcon"
              }), (0, xk.jsx)(ck, {}), (0, xk.jsx)("span", {
                className: "MatchReportPotgName",
                children: zk
              })]
            })]
          }), (0, xk.jsxs)("div", {
            className: "MatchReportActions",
            children: [(0, xk.jsxs)(Vk.g, {
              className: Gk()("MatchReportAction", {
                Expired: bk
              }),
              onClick: () => {
                Dk(null)
              },
              title: bk ? Pk(rk) : void 0,
              analyticsClick: {
                id: "match_history.watch",
                value: bk ? "expired" : Ck.game
              },
              children: [(0, xk.jsx)(Yk.c, {
                name: "play"
              }), " ", Pk("matchHistory:watch")]
            }), null !== Ck.potg && (0, xk.jsxs)(hk, {
              className: Gk()("MatchReportAction", {
                Expired: bk
              }),
              onClick: () => {
                Dk((0, Qk.B)(Ck))
              },
              title: Pk(bk ? rk : "matchHistory:viewPotg"),
              ariaLabel: Pk("matchHistory:viewPotg"),
              analyticsClick: {
                id: "match_history.watch_potg",
                value: bk ? "expired" : Ck.game
              },
              children: [(0, xk.jsx)(Yk.c, {
                name: "trophy"
              }), " ", Pk("matchHistory:potg")]
            }), null !== dk && (null !== ak || !bk) && (0, xk.jsx)(lk, {
              saver: dk,
              matchKey: Ck.key,
              game: Ck.game,
              saved: null !== ak,
              onNote: Zk
            }), Lk && (0, xk.jsxs)(Vk.g, {
              className: "MatchReportAction",
              onClick: () => {
                Rk(!Uk)
              },
              analyticsClick: {
                id: "match_history.advanced",
                value: Uk ? "close" : "open"
              },
              children: [(0, xk.jsx)(Yk.c, {
                name: Uk ? "arrow-left" : "list"
              }), " ", Pk(Uk ? "postMatch:backToResults" : "postMatch:advancedStats")]
            })]
          }), null !== fk && (0, xk.jsx)("div", {
            className: "MatchReportExpiredNote SmallTextLight",
            role: "status",
            children: fk
          }), bk && pk && (0, xk.jsx)("div", {
            className: "MatchReportExpiredNote SmallTextLight",
            role: "status",
            children: Pk(rk)
          })]
        }), (0, xk.jsx)(uk.e, {
          report: Ck.report,
          view: yk,
          advancedOpen: Uk,
          lobbyOutfits: !1
        })]
      })
    }

    function lk(kk) {
      let {
        saver: ek,
        matchKey: Ck,
        game: Tk,
        saved: wk,
        onNote: ik
      } = kk;
      const Gk = function(kk, ek, Ck) {
        const {
          t: Tk
        } = (0, Sk.D)(), [wk, ik] = (0, Xk.useState)(Ck ? "saved" : "idle");
        (0, Xk.useEffect)((() => {
          ik(Ck ? "saved" : "idle")
        }), [Ck]);
        const Gk = (0, Ak.i)(wk);
        return {
          view: Gk,
          note: null === Gk.note ? null : Tk(Gk.note.key),
          save: () => {
            ik("saving"), kk.save(ek).then((kk => {
              "ok" in kk ? (ik("saved"), (0, Jk.b)(ek, kk.clip.key)) : "notPlayed" === kk.error ? ik("failed") : ik(kk.error)
            }))
          }
        }
      }(ek, Ck, wk);
      return (0, Xk.useEffect)((() => {
        ik(Gk.note)
      }), [Gk.note, ik]), (0, xk.jsx)(yk, {
        save: Gk,
        game: Tk,
        className: "MatchReportAction"
      })
    }
    var pk = Ck(11046);
    const nk = "MatchHistoryPopup";

    function fk(kk) {
      let {
        name: ek,
        isOwnProfile: Ck,
        source: Tk,
        start: ik,
        goTo: Gk,
        close: Vk,
        back: Yk
      } = kk;
      const {
        t: dk
      } = (0, Sk.D)(), [uk, Kk] = (0, Xk.useState)("match" === ik.kind ? ik.entry : null), [Qk] = (0, Xk.useState)(Date.now), Jk = "list" === ik.kind, Pk = (0, Xk.useRef)(null), ck = (0, Xk.useRef)(0);
      (0, Xk.useLayoutEffect)((() => {
        null !== Pk.current && (Pk.current.scrollTop = null === uk ? ck.current : 0)
      }), [uk]), Yk.current = () => !(!Jk || null === uk) && (Kk(null), !0);
      return (0, xk.jsxs)(xk.Fragment, {
        children: [Jk && null === uk && (0, xk.jsx)(wk.c, {
          children: dk("matchHistory:title")
        }), (0, xk.jsxs)("div", {
          ref: Pk,
          className: "MatchHistoryOverlay",
          children: [Jk && (0, xk.jsx)("div", {
            hidden: null !== uk,
            children: (0, xk.jsx)(pk.e, {
              texts: Zk(dk, ek, Ck),
              source: Tk,
              now: Qk,
              onOpen: kk => {
                var ek, Ck;
                ck.current = null !== (ek = null === (Ck = Pk.current) || void 0 === Ck ? void 0 : Ck.scrollTop) && void 0 !== ek ? ek : 0, Kk(kk)
              }
            })
          }), null !== uk && (0, xk.jsx)(Uk, {
            source: Tk,
            matchKey: uk.key,
            entry: uk,
            now: Qk,
            goTo: kk => {
              Vk(), Gk(kk)
            }
          }, uk.key)]
        })]
      })
    }

    function Zk(kk, ek, Ck) {
      return {
        hidden: kk("matchHistory:hidden", {
          name: ek
        }),
        empty: kk(Ck ? "matchHistory:emptyOwn" : "matchHistory:emptyOther")
      }
    }

    function ak(kk) {
      const ek = {
        current: () => !1
      };
      let Ck = () => {};
      const Xk = () => {
        ek.current() || Ck()
      };
      Tk.NotificationProvider.showCustomPopup({
        body: Xk => (Ck = Xk, (0, xk.jsx)(fk, {
          ...kk,
          close: Xk,
          back: ek
        })),
        middleScreenPopupClassName: nk,
        onExitButton: Xk,
        dismiss: Xk
      })
    }
  },
  11046: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => Pk,
      f: () => Jk
    });
    Ck(10929);
    var Xk = Ck(62),
      Sk = Ck(11054),
      Tk = Ck(1510),
      wk = Ck(2043),
      ik = Ck(2007),
      Gk = Ck(1363),
      Vk = Ck.n(Gk),
      Yk = Ck(1917),
      dk = Ck(11033),
      uk = Ck(11040),
      Kk = Ck(1402);

    function Qk(kk) {
      var ek, Ck, Xk;
      let {
        entry: Sk,
        now: ik,
        onOpen: Gk
      } = kk;
      const {
        t: Qk,
        selectedLanguage: Jk
      } = (0, Tk.D)(), Pk = (0, dk.T)(Sk, (0, uk.o)()), xk = (0, dk.i)(Pk), ck = (0, Tk.r)(Jk.code, "homePage:profileTimeAgo"), Ak = (0, dk.w)(Pk.game), yk = [null === Ak ? Pk.game : Qk(Ak), Qk("homePage:profileTimeAgo", {
        time: (0, dk.H)(ck, Pk.endedAt, ik)
      }), (0, dk.e)(Pk.lengthMs)].join(" \xb7 ");
      return (0, Kk.jsxs)("button", {
        type: "button",
        className: Vk()("MatchHistoryRow", `Result-${null!==(ek=xk.result)&&void 0!==ek?ek:"none"}`),
        onClick: () => {
          Gk(Pk)
        },
        ...(0, wk.getAnalyticsClickAttributes)({
          id: "profile.match_history_open",
          value: Pk.game
        }),
        children: [(0, Kk.jsxs)("span", {
          className: "MatchHistoryRowMain",
          children: [(0, Kk.jsxs)("span", {
            className: "MatchHistoryRowTop",
            children: [null !== xk.resultKey && (0, Kk.jsx)("span", {
              className: "MatchHistoryRowResult",
              children: Qk(xk.resultKey)
            }), null !== xk.place && (0, Kk.jsx)("span", {
              className: "MatchHistoryRowPlace",
              children: Qk("matchHistory:place", {
                place: xk.place
              })
            }), null !== xk.teamColour && (0, Kk.jsx)("span", {
              className: "MatchHistoryRowTeam",
              style: {
                "--teamColour": xk.teamColour
              },
              title: null !== (Ck = xk.teamName) && void 0 !== Ck ? Ck : void 0,
              children: (0, Kk.jsx)("span", {
                className: "VisuallyHidden",
                children: Qk("matchHistory:teamName", {
                  team: xk.teamName
                })
              })
            }), null !== xk.award && (0, Kk.jsx)("span", {
              className: Vk()("PostMatchTag", `Tag-${xk.award}`),
              children: Qk("mvp" === xk.award ? "postMatch:mvp" : "postMatch:svp")
            }), xk.potg && (0, Kk.jsxs)("span", {
              className: "MatchHistoryRowPotg",
              title: Qk("matchHistory:potgMeaning"),
              children: [(0, Kk.jsx)(Yk.c, {
                name: "trophy"
              }), " ", Qk("matchHistory:potg")]
            }), xk.left && (0, Kk.jsx)("span", {
              className: "PostMatchTag Tag-left",
              children: Qk("postMatch:left")
            }), xk.saved && (0, Kk.jsxs)("span", {
              className: "MatchHistoryRowSaved",
              title: Qk("matchHistory:saved"),
              children: [(0, Kk.jsx)(Yk.c, {
                name: "bookmark"
              }), (0, Kk.jsx)("span", {
                className: "VisuallyHidden",
                children: Qk("matchHistory:saved")
              })]
            })]
          }), (0, Kk.jsx)("span", {
            className: "MatchHistoryRowInfo SmallTextLight",
            children: yk
          })]
        }), null !== xk.kd && (0, Kk.jsxs)("span", {
          className: "MatchHistoryRowKd",
          children: [(0, Kk.jsxs)("span", {
            className: "MatchHistoryRowKdValue",
            children: [xk.kd.kills, " / ", xk.kd.deaths]
          }), (0, Kk.jsxs)("span", {
            className: "MatchHistoryRowKdRatio SmallTextLight",
            children: [null !== (Xk = xk.kd.ratio) && void 0 !== Xk ? Xk : Qk("matchHistory:perfectKd"), " ", Qk("matchHistory:kd")]
          })]
        }), xk.stats.length > 0 && (0, Kk.jsx)("span", {
          className: "MatchHistoryRowStats",
          children: xk.stats.map((kk => (0, Kk.jsxs)("span", {
            className: "MatchHistoryRowStat",
            title: Qk(kk.labelKey),
            children: [(0, Kk.jsx)(Yk.c, {
              name: kk.icon,
              className: "MatchHistoryRowStatIcon"
            }), (0, Kk.jsx)("span", {
              className: "MatchHistoryRowStatValue",
              children: kk.value
            }), (0, Kk.jsx)("span", {
              className: "MatchHistoryRowStatName SmallTextLight",
              children: Qk(kk.labelKey)
            }), (0, Kk.jsx)("span", {
              className: "MatchHistoryRowStatShortName SmallTextLight",
              "aria-hidden": !0,
              children: Qk(kk.shortLabelKey)
            })]
          }, kk.key)))
        })]
      })
    }

    function Jk(kk) {
      let {
        className: ek,
        title: Ck,
        texts: Gk,
        source: Vk,
        onOpen: Yk,
        onSeeMore: dk,
        seeMoreAnalytics: uk
      } = kk;
      const {
        t: Jk
      } = (0, Tk.D)(), [Pk, ck] = (0, Xk.useState)({
        status: "loading"
      }), [Ak, yk] = (0, Xk.useState)(0), [Uk, Rk] = (0, Xk.useState)(Date.now);
      (0, Xk.useEffect)((() => {
        let kk = !1;
        return ck({
          status: "loading"
        }), Vk.getPage(null, Sk.d).then((ek => {
          kk || (Rk(Date.now()), ck({
            status: "loaded",
            page: ek
          }))
        }), (ek => {
          console.warn(`Failed to load ${Ck}`, ek), kk || ck({
            status: "failed"
          })
        })), () => {
          kk = !0
        }
      }), [Vk, Ak, Ck]);
      const lk = "loaded" === Pk.status ? Pk.page : null;
      return (0, Kk.jsxs)("div", {
        className: `ProfileMatchList ${ek}`,
        children: [(0, Kk.jsx)("div", {
          className: "ProfileMatchListTitle SmallTextBold",
          children: Ck
        }), !0 === (null === lk || void 0 === lk ? void 0 : lk.hidden) && (0, Kk.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: Gk.hidden
        }), null !== lk && !lk.hidden && 0 === lk.entries.length && (0, Kk.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: Gk.empty
        }), "failed" === Pk.status && (0, Kk.jsxs)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: [Jk("matchHistory:loadFailed"), (0, Kk.jsx)(ik.g, {
            onClick: () => {
              yk(Ak + 1)
            },
            children: Jk("matchHistory:tryAgain")
          })]
        }), ("loading" === Pk.status || null !== lk && lk.entries.length > 0) && (0, Kk.jsxs)("div", {
          className: "MatchHistoryRows",
          children: ["loading" === Pk.status && (0, Kk.jsx)(xk, {
            count: Sk.d
          }), null === lk || void 0 === lk ? void 0 : lk.entries.slice(0, Sk.d).map((kk => (0, Kk.jsx)(Qk, {
            entry: kk,
            now: Uk,
            onOpen: Yk
          }, kk.key)))]
        }), null !== lk && null !== lk.cursor && lk.entries.length > 0 && (0, Kk.jsx)("button", {
          type: "button",
          className: "ProfileMatchListSeeMore SmallTextBold",
          onClick: dk,
          ...(0, wk.getAnalyticsClickAttributes)(uk),
          children: Jk("matchHistory:seeMore")
        })]
      })
    }

    function Pk(kk) {
      let {
        texts: ek,
        source: Ck,
        now: wk,
        onOpen: Gk
      } = kk;
      const {
        t: Vk
      } = (0, Tk.D)(), [Yk, dk] = (0, Xk.useState)({
        entries: [],
        cursor: null,
        status: "loading",
        hidden: !1
      }), [uk, Jk] = (0, Xk.useState)({
        cursor: null,
        n: 0
      });
      return (0, Xk.useEffect)((() => {
        let kk = !1;
        return dk((kk => ({
          ...kk,
          status: "loading"
        }))), Ck.getPage(uk.cursor, Sk.c).then((ek => {
          kk || dk((kk => ({
            entries: null === uk.cursor ? ek.entries : [...kk.entries, ...ek.entries],
            cursor: ek.cursor,
            status: "loaded",
            hidden: ek.hidden
          })))
        }), (() => {
          kk || dk((kk => ({
            ...kk,
            status: "failed"
          })))
        })), () => {
          kk = !0
        }
      }), [Ck, uk]), (0, Kk.jsxs)("div", {
        className: "MatchListPaged",
        children: [Yk.hidden && (0, Kk.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: ek.hidden
        }), !Yk.hidden && "loaded" === Yk.status && 0 === Yk.entries.length && (0, Kk.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: ek.empty
        }), (0, Kk.jsxs)("div", {
          className: "MatchHistoryRows",
          children: [Yk.entries.map((kk => (0, Kk.jsx)(Qk, {
            entry: kk,
            now: wk,
            onOpen: Gk
          }, kk.key))), "loading" === Yk.status && (0, Kk.jsx)(xk, {
            count: 0 === Yk.entries.length ? 5 : 2
          })]
        }), "failed" === Yk.status && (0, Kk.jsxs)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: [Vk("matchHistory:loadFailed"), (0, Kk.jsx)(ik.g, {
            onClick: () => {
              Jk({
                cursor: uk.cursor,
                n: uk.n + 1
              })
            },
            children: Vk("matchHistory:tryAgain")
          })]
        }), "loaded" === Yk.status && null !== Yk.cursor && (0, Kk.jsx)(ik.g, {
          className: "MatchHistoryShowMore",
          onClick: () => {
            Jk({
              cursor: Yk.cursor,
              n: uk.n + 1
            })
          },
          children: Vk("matchHistory:loadMore")
        })]
      })
    }

    function xk(kk) {
      let {
        count: ek
      } = kk;
      return (0, Kk.jsx)(Kk.Fragment, {
        children: Array.from({
          length: ek
        }, ((kk, ek) => (0, Kk.jsx)("div", {
          className: "MatchHistoryRow Placeholder",
          "aria-hidden": !0
        }, ek)))
      })
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);