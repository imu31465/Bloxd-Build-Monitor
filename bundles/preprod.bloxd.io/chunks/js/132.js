export const id = 132;
export const ids = [132];
export const modules = {
  10942: (kk, ek, Ck) => {
    Ck.d(ek, {
      B: () => Jk,
      D: () => wk,
      d: () => dk,
      h: () => Pk,
      k: () => uk,
      n: () => ik,
      r: () => Vk,
      v: () => Yk,
      x: () => Kk,
      z: () => xk
    });
    var Xk = Ck(156),
      Sk = Ck(7893);
    const Tk = 4;

    function wk(kk) {
      return Math.min(kk.winners.length, Tk)
    }

    function ik(kk, ek) {
      var Ck;
      let Sk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
      const Tk = new Set(kk.winnerIndices),
        wk = new Set(kk.svpIndices),
        ik = kk.players.map(((Ck, ik) => {
          var Gk;
          return {
            ...Ck,
            index: ik,
            isLocal: null !== ek && Ck.id === ek,
            isViewer: null !== Sk && Sk !== ek && Ck.id === Sk,
            won: Tk.has(ik),
            isMvp: kk.mvpIndex === ik,
            isSvp: wk.has(ik),
            colour: kk.teams && null !== Ck.team && null !== (Gk = (0, Xk.kb)(Ck.team)) && void 0 !== Gk ? Gk : null
          }
        })),
        Vk = null !== (Ck = ik.find((kk => kk.isLocal))) && void 0 !== Ck ? Ck : null,
        Yk = kk.teams ? function(kk) {
          const ek = new Map;
          for (const Xk of kk) {
            var Ck;
            const kk = null !== (Ck = Xk.team) && void 0 !== Ck ? Ck : "";
            let Sk = ek.get(kk);
            void 0 === Sk && (Sk = {
              team: kk,
              colour: Xk.colour,
              won: !1,
              rows: []
            }, ek.set(kk, Sk)), Sk.won ||= Xk.won, Sk.rows.push(Xk)
          }
          return [...ek.values()]
        }(ik) : [{
          team: "",
          colour: null,
          won: !1,
          rows: ik
        }];
      return {
        report: kk,
        result: Gk(kk, Vk),
        rows: ik,
        local: Vk,
        groups: Yk,
        winners: ik.filter((kk => kk.won && !0 !== kk.left)),
        winningGroup: kk.teams ? Yk.find((kk => kk.won)) : void 0,
        advanced: Qk(kk, ik)
      }
    }

    function Gk(kk, ek) {
      switch (kk.outcome) {
        case "coop":
          return "coop";
        case "draw":
          return "draw";
        case "noWinner":
          return "over";
        case "teamWin":
          return null === ek ? "over" : ek.won ? "victory" : "defeat"
      }
    }

    function Vk(kk) {
      return kk.players.some((kk => null !== kk.place))
    }

    function Yk(kk) {
      var ek;
      return !0 === kk.left ? kk.index + 1 : null !== (ek = kk.place) && void 0 !== ek ? ek : kk.index + 1
    }
    const dk = {
      ids: [],
      byId: {},
      localId: null
    };

    function uk(kk, ek) {
      var Ck, Xk;
      const Tk = null === (Ck = ek[kk.id]) || void 0 === Ck ? void 0 : Ck.cosmetics;
      return Tk ? Object.entries((0, Sk.k)(Tk)) : null !== (Xk = kk.cosmetics) && void 0 !== Xk ? Xk : []
    }

    function Kk(kk, ek) {
      var Ck;
      const Xk = null === (Ck = ek[kk.id]) || void 0 === Ck ? void 0 : Ck.cosmetics;
      return Xk || (void 0 !== kk.cosmetics ? Object.fromEntries(kk.cosmetics) : void 0)
    }

    function Qk(kk, ek) {
      return kk.advanced.map((kk => ({
        ...kk,
        columns: kk.columns.filter((kk => ek.some((ek => {
          var Ck;
          return 0 !== (null !== (Ck = ek.stats[kk.key]) && void 0 !== Ck ? Ck : 0)
        }))))
      }))).filter((kk => kk.columns.length > 0))
    }

    function Jk(kk) {
      var ek;
      const Ck = null === (ek = kk.winningGroup) || void 0 === ek ? void 0 : ek.rows;
      return kk.groups.every((kk => 1 === kk.rows.length)) && 1 === (null === Ck || void 0 === Ck ? void 0 : Ck.length) && !0 !== Ck[0].left ? Ck[0] : void 0
    }
    const Pk = 3e3;

    function xk(kk) {
      return "coop" !== kk.outcome
    }
  },
  10953: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Gk,
      g: () => Vk
    });
    var Xk = Ck(8639);
    const Sk = "#35436e",
      Tk = 3,
      wk = "#35436e",
      ik = 4.5;

    function Gk(kk) {
      return Yk(kk, Sk, Tk)
    }

    function Vk(kk) {
      return Yk(kk, wk, ik)
    }

    function Yk(kk, ek, Ck) {
      const Sk = dk((0, Xk.b)(ek)),
        Tk = kk => {
          return ek = dk(kk), Xk = Sk, (Math.max(ek, Xk) + .05) / (Math.min(ek, Xk) + .05) >= Ck;
          var ek, Xk
        },
        wk = (0, Xk.b)(kk);
      if (Tk(wk)) return kk;
      for (let ik = 5; ik < 100; ik += 5) {
        const kk = (0, Xk.b)((0, Xk.e)(wk.map((kk => kk + (255 - kk) * ik / 100))));
        if (Tk(kk)) return (0, Xk.e)(kk)
      }
      return "#ffffff"
    }

    function dk(kk) {
      const [ek, Ck, Xk] = kk.map((kk => {
        const ek = kk / 255;
        return ek <= .03928 ? ek / 12.92 : ((ek + .055) / 1.055) ** 2.4
      }));
      return .2126 * ek + .7152 * Ck + .0722 * Xk
    }
  },
  11057: (kk, ek, Ck) => {
    Ck.d(ek, {
      f: () => dk,
      c: () => uk
    });
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(7963),
      wk = Ck(7969),
      ik = Ck(1510),
      Gk = Ck(2007),
      Vk = Ck(7735),
      Yk = Ck(1402);

    function dk(kk) {
      let {
        title: ek,
        owner: Ck,
        goBack: Xk,
        children: dk
      } = kk;
      const {
        t: uk
      } = (0, ik.D)();
      return (0, Vk.c)(Xk), (0, Yk.jsxs)("div", {
        className: Sk()("MatchListPage", (0, Tk.o)()),
        children: [(0, Yk.jsx)("div", {
          className: "MatchListPageBackground",
          children: (0, Yk.jsx)("div", {
            className: "MatchListPageBackgroundTexture",
            style: {
              backgroundImage: `url(${wk})`
            }
          })
        }), (0, Yk.jsx)("div", {
          className: "MatchListPageHeader",
          children: (0, Yk.jsx)(Gk.b, {
            onClick: Xk,
            children: uk("general:back")
          })
        }), (0, Yk.jsxs)("div", {
          className: "MatchListPageBody",
          children: [(0, Yk.jsxs)("h1", {
            className: "MatchListPageTitle FullyFancyText",
            children: [ek, null !== Ck && (0, Yk.jsx)("span", {
              className: "MatchListPageOwner SmallTextLight",
              children: Ck
            })]
          }), dk]
        })]
      })
    }

    function uk(kk) {
      let {
        children: ek
      } = kk;
      return (0, Yk.jsx)("div", {
        className: "MatchListPageMessage",
        children: ek
      })
    }
  },
  11072: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Kk,
      f: () => Jk,
      i: () => Qk
    });
    Ck(10929);
    var Xk = Ck(62),
      Sk = Ck(11054),
      Tk = Ck(1510),
      wk = Ck(1874),
      ik = Ck(2043),
      Gk = Ck(2007),
      Vk = Ck(1917),
      Yk = Ck(11040),
      dk = Ck(11033),
      uk = Ck(1402);

    function Kk(kk) {
      let {
        clips: ek,
        saver: Ck,
        goTo: wk,
        openFullList: Gk
      } = kk;
      const {
        t: Vk
      } = (0, Tk.D)(), [Yk, dk] = (0, Xk.useState)(!1), Kk = Qk(ek);
      if (0 === Kk.length) return null;
      const Pk = Kk.length > Sk.d && !Yk;
      return (0, uk.jsxs)("div", {
        className: "ProfileMatchList PlayerProfileSavedMatches",
        children: [(0, uk.jsx)("div", {
          className: "ProfileMatchListTitle SmallTextBold",
          children: Vk("matchHistory:savedMatches")
        }), (0, uk.jsx)(Jk, {
          clips: Pk ? Kk.slice(0, Sk.d) : Kk,
          saver: Ck,
          goTo: wk
        }), Pk && (0, uk.jsx)("button", {
          type: "button",
          className: "ProfileMatchListSeeMore SmallTextBold",
          onClick: () => {
            null === Gk ? dk(!0) : Gk()
          },
          ...(0, ik.getAnalyticsClickAttributes)({
            id: "profile.saved_matches_see_more"
          }),
          children: Vk("matchHistory:seeMore")
        })]
      })
    }

    function Qk(kk) {
      const {
        removed: ek
      } = (0, Yk.o)();
      return kk.filter((kk => !ek.has(kk.key)))
    }

    function Jk(kk) {
      let {
        clips: ek,
        saver: Ck,
        goTo: Sk
      } = kk;
      const {
        t: Kk,
        selectedLanguage: Qk
      } = (0, Tk.D)(), [Jk, Pk] = (0, Xk.useState)(new Set), [xk] = (0, Xk.useState)(Date.now), ck = (0, Tk.r)(Qk.code, "homePage:profileTimeAgo");
      return (0, uk.jsx)("div", {
        className: "MatchHistoryRows",
        children: ek.map((kk => {
          const ek = (0, dk.w)(kk.game);
          return (0, uk.jsxs)("div", {
            className: "SavedMatchRow",
            children: [(0, uk.jsxs)("button", {
              type: "button",
              className: "MatchHistoryRow Result-none",
              onClick: () => {
                Sk((0, dk.D)(kk.key, kk.game))
              },
              ...(0, ik.getAnalyticsClickAttributes)({
                id: "profile.watch_saved_match",
                value: kk.game
              }),
              children: [(0, uk.jsx)(Vk.c, {
                name: "play",
                className: "SavedMatchRowPlay"
              }), (0, uk.jsxs)("span", {
                className: "MatchHistoryRowMain",
                children: [(0, uk.jsx)("span", {
                  className: "MatchHistoryRowTop",
                  children: null === ek ? kk.game : Kk(ek)
                }), (0, uk.jsx)("span", {
                  className: "MatchHistoryRowInfo SmallTextLight",
                  children: Kk("homePage:profileTimeAgo", {
                    time: (0, dk.H)(ck, kk.at, xk)
                  })
                })]
              }), (0, uk.jsx)("span", {
                className: "VisuallyHidden",
                children: Kk("matchHistory:watch")
              })]
            }), null !== Ck && (0, uk.jsx)(Gk.S, {
              className: "SavedMatchRowRemove",
              ariaLabel: Kk("matchHistory:removeSaved"),
              title: Kk("matchHistory:removeSaved"),
              padDestructive: !0,
              loading: Jk.has(kk.clipId),
              onClick: () => {
                !async function(kk, ek) {
                  const {
                    clipId: Ck
                  } = ek;
                  if (!0 !== await wk.NotificationProvider.showPromptPopup({
                      title: "matchHistory:removeSavedConfirm",
                      confirmText: "matchHistory:removeSaved",
                      cancelText: "general:cancel",
                      tone: "destructive"
                    }).getResult()) return;
                  Pk((kk => new Set([...kk, Ck])));
                  const Xk = await kk.remove(Ck);
                  Pk((kk => {
                    const ek = new Set(kk);
                    return ek.delete(Ck), ek
                  })), Xk ? (0, Yk.f)(ek.key) : wk.NotificationProvider.showAlertPopup({
                    title: "matchHistory:removeSavedFailed",
                    confirmText: "general:ok"
                  })
                }(Ck, kk)
              },
              analyticsClick: {
                id: "profile.remove_saved_match",
                value: kk.game
              },
              children: (0, uk.jsx)(Vk.c, {
                name: "trash-can"
              })
            })]
          }, kk.clipId)
        }))
      })
    }
  },
  11067: (kk, ek, Ck) => {
    Ck.r(ek), Ck.d(ek, {
      default: () => Rk
    });
    Ck(10929);
    var Xk = Ck(62),
      Sk = Ck(2092),
      Tk = Ck(11040),
      wk = Ck(2756),
      ik = Ck(1369),
      Gk = Ck(1510),
      Vk = Ck(1917),
      Yk = Ck(2019),
      dk = Ck(2079),
      uk = Ck(2007),
      Kk = Ck(8035),
      Qk = Ck(1414),
      Jk = Ck(5555),
      Pk = Ck(11057),
      xk = Ck(8030),
      ck = Ck(11060),
      Ak = Ck(11033),
      yk = Ck(11072),
      Uk = Ck(1402);

    function Rk() {
      var kk;
      const {
        t: ek
      } = (0, Gk.D)(), Ck = (0, dk.useNavigatePreserveSearch)(), Rk = (0, Sk.x)(), {
        urlId: lk = ""
      } = (0, Sk.F)(), {
        userContext: pk,
        isUserContextUpdating: nk
      } = (0, Qk.b)(), [fk, Zk] = (0, Xk.useState)({
        status: "loading"
      }), [ak, qk] = (0, Xk.useState)(0), bk = (0, Tk.o)().version, rk = (0, Xk.useRef)(null);
      (0, Xk.useEffect)((() => {
        wk.gameBridge.send("leaveGame", {
          reloadPath: null
        }), ik.g.close({
          gameState: "landingPage"
        })
      }), [Rk.key]), (0, Xk.useEffect)((() => {
        if (nk) return void(rk.current = null);
        let kk = !1;
        const ek = rk.current,
          Ck = null !== ek && ek.urlId === lk && ek.userContext === pk && ek.attempt === ak;
        return rk.current = {
          urlId: lk,
          userContext: pk,
          attempt: ak
        }, Zk((kk => Ck && "loaded" === kk.status ? kk : {
          status: "loading"
        })), bk > 0 && Jk.e.invalidate({
          urlId: lk
        }), Jk.e.get(pk, {
          urlId: lk
        }).then((ek => {
          kk || Zk({
            status: "loaded",
            profile: ek
          })
        }), (ek => {
          console.warn("Failed to load the profile of a Saved matches page", ek), kk || Zk((kk => Ck && "loaded" === kk.status ? kk : {
            status: "failed"
          }))
        })), () => {
          kk = !0
        }
      }), [lk, pk, nk, ak, bk]);
      const Mk = "loaded" !== fk.status || nk ? null : fk.profile,
        jk = null !== (kk = null === Mk || void 0 === Mk ? void 0 : Mk.player.name) && void 0 !== kk ? kk : null,
        Lk = null !== jk && pk.getPlayerName().toLowerCase() === jk.toLowerCase(),
        {
          clips: zk,
          saver: hk,
          sample: Dk
        } = (0, ck.e)(Lk, null === Mk ? null : (0, Ak.Q)(Mk)),
        Ek = (0, yk.i)(null !== zk && void 0 !== zk ? zk : []),
        sk = (0, xk.i)(Rk.pathname),
        Ik = (0, Kk.j)(sk);
      return (0, Uk.jsxs)(Pk.f, {
        title: ek("matchHistory:savedMatches"),
        owner: null === jk || Lk ? null : jk,
        goBack: Ik,
        children: ["failed" === fk.status && (0, Uk.jsxs)(Pk.c, {
          children: [(0, Uk.jsx)(Vk.c, {
            name: "face-dizzy"
          }), (0, Uk.jsx)("div", {
            children: ek("matchHistory:loadFailed")
          }), (0, Uk.jsx)(uk.d, {
            onClick: () => {
              qk(ak + 1)
            },
            children: ek("general:tryAgain")
          })]
        }), "failed" !== fk.status && null === Mk && (0, Uk.jsx)(Pk.c, {
          children: (0, Uk.jsx)(Yk.b, {})
        }), null !== Mk && !Dk && !0 === Mk.savedMatchesHidden && (0, Uk.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: ek("matchHistory:hidden", {
            name: Mk.player.name
          })
        }), null !== Mk && (Dk ? null !== zk : !0 !== Mk.savedMatchesHidden) && 0 === Ek.length && (0, Uk.jsx)("div", {
          className: "MatchHistoryNote SmallTextLight",
          children: ek("matchHistory:savedEmpty")
        }), Ek.length > 0 && (0, Uk.jsx)(yk.f, {
          clips: Ek,
          saver: hk,
          goTo: Ck
        }, `${lk}:${String(Lk)}:${String(Dk)}`)]
      })
    }
  },
  10965: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Jk,
      e: () => Qk,
      g: () => Kk,
      k: () => dk,
      o: () => uk
    });
    var Xk = Ck(10978),
      Sk = Ck(417),
      Tk = Ck(2058),
      wk = Ck(129),
      ik = Ck(1420),
      Gk = Ck(10969);
    const Vk = "~potg",
      Yk = "~start";

    function dk(kk, ek) {
      const {
        from: Ck,
        followEntityId: Sk
      } = ek, Tk = null !== Sk && Xk.b.test(Sk) ? `~${Sk}` : "";
      return "start" === Ck ? "" === Tk ? kk : `${kk}${Yk}${Tk}` : `${kk}${Vk}${Tk}`
    }

    function uk() {
      const kk = wk.currentUrl.getSearchParam(wk.MATCH_REPLAY_PARAM);
      return null === kk ? null : (wk.currentUrl.removeSearchParam(wk.MATCH_REPLAY_PARAM), function(kk) {
        const ek = kk.includes(Yk),
          Ck = ek ? Yk : Vk,
          Sk = kk.indexOf(Ck),
          Tk = Sk < 0 ? kk : kk.slice(0, Sk);
        if (!(0, Xk.j)(Tk)) return null;
        if (Sk < 0) return {
          key: Tk,
          start: {
            from: "start",
            followEntityId: null
          }
        };
        const wk = kk.slice(Sk + Ck.length);
        return "" === wk || wk.startsWith("~") ? {
          key: Tk,
          start: {
            from: ek ? "start" : "playOfTheGame",
            followEntityId: Xk.b.test(wk.slice(1)) ? wk.slice(1) : null
          }
        } : null
      }(kk))
    }

    function Kk() {
      return wk.currentUrl.getSearchParam(wk.MATCH_REPLAY_PARAM)
    }

    function Qk(kk) {
      let ek = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Kk();
      if (null === ek) return kk;
      const Ck = new URL(kk, window.location.origin);
      return Ck.searchParams.set(wk.MATCH_REPLAY_PARAM, ek), Ck.pathname + Ck.search + Ck.hash
    }
    async function Jk(kk) {
      (0, Gk.l)(Gk.d.matchDownloading);
      try {
        return {
          bytes: await Tk.c.getMatchReplay(await ik.userContextManager.getCurrentUserContext(), kk),
          source: {
            fileName: kk.slice(kk.lastIndexOf("/") + 1),
            matchKey: kk
          }
        }
      } catch (ek) {
        const kk = ek instanceof Sk.b && 435 === ek.httpCode && (0, Xk.f)(ek.responseBody) ? Gk.d.matchNotKept : Gk.d.matchDownloadFailed;
        throw new Error(kk.text, {
          cause: ek
        })
      } finally {
        (0, Gk.h)(Gk.d.matchDownloading)
      }
    }
  },
  10969: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => wk,
      h: () => Vk,
      l: () => Yk,
      o: () => Gk
    });
    var Xk = Ck(26);
    const Sk = 1500,
      Tk = 1e3,
      wk = {
        recordingStarted: {
          text: "Started recording",
          type: "Success"
        },
        recordingStopped: {
          text: "Stopped recording",
          type: "Success"
        },
        recordingSaved: {
          text: "Recording saved",
          type: "Success"
        },
        clipSaved: {
          text: "Clip saved",
          type: "Success"
        },
        limitReached: {
          text: "Your recording reached its size limit, so it was saved.",
          type: "Warning"
        },
        recordingDiscarded: {
          text: "Your recording stopped and couldn't be saved.",
          type: "Error"
        },
        recordingTurnedOff: {
          text: "This game turned off recording, so your recording was discarded",
          type: "Error",
          timeoutMs: 3e3
        },
        recordingFailed: {
          text: "Your recording couldn't be saved, so try again.",
          type: "Error"
        },
        clipFailed: {
          text: "Your clip couldn't be saved, so try again.",
          type: "Error"
        },
        clipEmpty: {
          text: "Clip buffer is empty",
          type: "Error"
        },
        clippingNotOn: {
          text: "Clipping is not enabled",
          type: "Error"
        },
        disallowed: {
          text: "Recording is turned off in this game",
          type: "Error"
        },
        closeViewerFirst: {
          text: "Close Replay Mode to start recording",
          type: "Error"
        },
        appCantSave: {
          text: "Saving replays and videos isn't in the app yet, so use bloxd.io in a browser.",
          type: "Error",
          timeoutMs: 3e3
        },
        saveBusy: {
          text: "Wait for the last save to finish, then try again.",
          type: "Error"
        },
        saveClosed: {
          text: "The replay closed or changed before it was saved, so save it again.",
          type: "Error"
        },
        cantOpen: {
          text: "This replay can't be opened, so try a different file.",
          type: "Error"
        },
        replayTooOld: {
          text: "This replay was made with an older version of Bloxd and can't be opened.",
          type: "Error"
        },
        replayNotKept: {
          text: "Bloxd updated as your replay opened, so open it again.",
          type: "Error"
        },
        matchDownloading: {
          text: "Loading the match's replay",
          type: "Success",
          timeoutMs: 12e4
        },
        matchNotKept: {
          text: "This match's replay is no longer kept.",
          type: "Error"
        },
        matchDownloadFailed: {
          text: "The match's replay didn't load, so try again shortly.",
          type: "Error"
        },
        cropFailed: {
          text: "The crop didn't work, so try again.",
          type: "Error"
        },
        cropBusy: {
          text: "Wait for the crop to finish, then try again.",
          type: "Error"
        },
        viewerLoadFailed: {
          text: "The replay viewer didn't load, so try again.",
          type: "Error"
        },
        coreStopped: {
          text: "Reload the page to watch another replay.",
          type: "Error"
        }
      },
      ik = new Set(Object.values(wk).filter((kk => "Error" === kk.type)).map((kk => kk.text)));

    function Gk(kk) {
      return kk instanceof Error && ik.has(kk.message) ? kk.message : void 0
    }

    function Vk(kk) {
      Xk.k.Xd("hideBottomMessage", kk.text)
    }

    function Yk(kk) {
      var ek;
      const Ck = null !== (ek = kk.timeoutMs) && void 0 !== ek ? ek : "Error" === kk.type ? Sk : Tk;
      Xk.k.Xd("showBottomMessage", {
        message: kk.text,
        timeoutLength: Ck,
        type: kk.type
      })
    }
  },
  8639: (kk, ek, Ck) => {
    function Xk(kk) {
      return `#${[0,1,2].map((ek=>Math.round(Math.min(255,Math.max(0,kk[ek]))).toString(16).padStart(2,"0"))).join("")}`
    }

    function Sk(kk) {
      return [parseInt(kk.slice(1, 3), 16), parseInt(kk.slice(3, 5), 16), parseInt(kk.slice(5, 7), 16)]
    }
    Ck.d(ek, {
      b: () => Sk,
      e: () => Xk
    })
  },
  10978: (kk, ek, Ck) => {
    Ck.d(ek, {
      b: () => Yk,
      d: () => wk,
      f: () => Sk,
      j: () => uk
    });
    const Xk = {
      reason: "matchNotKept"
    };

    function Sk(kk) {
      return "object" === typeof kk && null !== kk && kk.reason === Xk.reason
    }
    const Tk = "replays/m/",
      wk = 7776e6,
      ik = "A-Za-z0-9_",
      Gk = new RegExp(`^${Tk.replace(/\//g,"\\/")}\\d{8}\\/[${ik}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);

    function Vk(kk) {
      return "string" === typeof kk && Gk.test(kk)
    }
    const Yk = /^[0-9A-Za-z_-]{1,24}$/;
    const dk = new RegExp("^replays\\/s\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$");
    new RegExp(`(${Gk.source})|(${dk.source})`), new RegExp("^[A-Za-z0-9_-]{22}$");

    function uk(kk) {
      return Vk(kk) || function(kk) {
        return "string" === typeof kk && dk.test(kk)
      }(kk)
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);