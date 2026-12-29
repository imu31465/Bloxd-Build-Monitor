export const id = 131;
export const ids = [131];
export const modules = {
  10940: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Jk,
      e: () => Pk,
      i: () => Ak,
      j: () => Qk,
      n: () => xk
    });
    var Xk = Ck(1363),
      Sk = Ck.n(Xk),
      Tk = Ck(1510),
      wk = Ck(2816),
      ik = Ck(1917),
      Gk = Ck(4689),
      Vk = Ck(2721),
      Yk = Ck(10942),
      dk = Ck(10947),
      uk = Ck(10953),
      Kk = Ck(1402);

    function Qk(kk) {
      var ek;
      let {
        report: Ck,
        group: Xk
      } = kk;
      const Sk = null === (ek = Ck.teamLabels) || void 0 === ek ? void 0 : ek[Xk.team];
      return (0, Kk.jsxs)("span", {
        className: "PostMatchTeamName SmallTextBold",
        style: {
          "--teamColour": null === Xk.colour ? void 0 : (0, uk.c)(Xk.colour)
        },
        children: [void 0 !== Sk && (0, Kk.jsx)(Vk.c, {
          text: Sk
        }), void 0 === Sk && Xk.team]
      })
    }

    function Jk(kk) {
      let {
        row: ek
      } = kk;
      const {
        t: Ck
      } = (0, Tk.D)();
      return ek.isMvp || ek.isSvp ? (0, Kk.jsx)("span", {
        className: Sk()("PostMatchTag", ek.isMvp ? "Tag-mvp" : "Tag-svp"),
        children: Ck(ek.isMvp ? "postMatch:mvp" : "postMatch:svp")
      }) : null
    }

    function Pk(kk) {
      let {
        row: ek
      } = kk;
      const {
        t: Ck
      } = (0, Tk.D)();
      return !0 !== ek.left ? null : (0, Kk.jsx)("span", {
        className: "PostMatchTag Tag-left",
        children: Ck("postMatch:left")
      })
    }

    function xk(kk) {
      let {
        row: ek
      } = kk;
      const {
        t: Ck
      } = (0, Tk.D)();
      return ek.isViewer ? (0, Kk.jsx)("span", {
        className: "PostMatchTag Tag-you",
        children: Ck("postMatch:you")
      }) : null
    }
    const ck = 6;

    function Ak(kk) {
      let {
        view: ek,
        lobbyOutfits: Ck
      } = kk;
      const Xk = ek.groups.flatMap((kk => {
        if (ek.report.teams || kk.rows.length <= ck) return [{
          key: kk.team,
          group: kk
        }];
        const Ck = Math.ceil(kk.rows.length / 2);
        return [{
          key: `${kk.team}-1`,
          group: {
            ...kk,
            rows: kk.rows.slice(0, Ck)
          }
        }, {
          key: `${kk.team}-2`,
          group: {
            ...kk,
            rows: kk.rows.slice(Ck)
          }
        }]
      }));
      return (0, Kk.jsx)("div", {
        className: Sk()("PostMatchScoreboard", {
          SingleTable: 1 === Xk.length
        }),
        children: Xk.map((kk => (0, Kk.jsx)(yk, {
          view: ek,
          group: kk.group,
          lobbyOutfits: Ck
        }, kk.key)))
      })
    }

    function yk(kk) {
      var ek;
      let {
        view: Ck,
        group: Xk,
        lobbyOutfits: Vk
      } = kk;
      const {
        t: uk
      } = (0, Tk.D)(), ck = (0, wk.f)("players", Yk.d), Ak = Vk ? ck : Yk.d, {
        columns: yk
      } = Ck.report, Uk = !Ck.report.teams;
      return (0, Kk.jsxs)("table", {
        className: Sk()("PostMatchTable", {
          Won: Xk.won
        }),
        style: {
          "--teamColour": null !== (ek = Xk.colour) && void 0 !== ek ? ek : void 0
        },
        children: [(0, Kk.jsx)("thead", {
          children: (0, Kk.jsxs)("tr", {
            children: [(0, Kk.jsxs)("th", {
              className: "PostMatchTableName",
              children: [Uk && uk("postMatch:player"), !Uk && (0, Kk.jsxs)("span", {
                className: "PostMatchTableTeam",
                children: [(0, Kk.jsx)(Qk, {
                  report: Ck.report,
                  group: Xk
                }), Xk.won && (0, Kk.jsx)(ik.c, {
                  name: "trophy"
                })]
              })]
            }), yk.map((kk => (0, Kk.jsx)("th", {
              children: (0, Kk.jsx)(dk.c, {
                column: kk
              })
            }, kk.key)))]
          })
        }), (0, Kk.jsx)("tbody", {
          children: Xk.rows.map((kk => {
            const ek = (0, Yk.x)(kk, Ak.byId);
            return (0, Kk.jsxs)("tr", {
              className: Sk()({
                IsLocal: kk.isLocal,
                Won: kk.won,
                Left: !0 === kk.left
              }),
              children: [(0, Kk.jsx)("td", {
                className: "PostMatchTableName",
                children: (0, Kk.jsxs)("div", {
                  className: "PostMatchTablePlayer",
                  children: [Uk && (0, Kk.jsx)("span", {
                    className: "PostMatchTablePlace",
                    children: (0, Yk.v)(kk)
                  }), (0, Kk.jsx)("span", {
                    className: "PostMatchTableAvatar",
                    children: ek && (0, Kk.jsx)(Gk.e, {
                      cosmetics: ek
                    })
                  }), (0, Kk.jsx)("span", {
                    className: "PostMatchTablePlayerName",
                    children: kk.name
                  }), (0, Kk.jsx)(xk, {
                    row: kk
                  }), (0, Kk.jsx)(Jk, {
                    row: kk
                  }), (0, Kk.jsx)(Pk, {
                    row: kk
                  })]
                })
              }), yk.map((ek => {
                var Ck;
                return (0, Kk.jsx)("td", {
                  children: null !== (Ck = kk.stats[ek.key]) && void 0 !== Ck ? Ck : 0
                }, ek.key)
              }))]
            }, kk.index)
          }))
        })]
      })
    }
  },
  10947: (kk, ek, Ck) => {
    Ck.d(ek, {
      c: () => Gk
    });
    var Xk = Ck(1917),
      Sk = Ck(2921),
      Tk = Ck(2721),
      wk = Ck(1402);

    function ik(kk) {
      let {
        column: ek
      } = kk;
      const Ck = ek.icon;
      return void 0 === Ck ? null : "item" in Ck ? (0, wk.jsx)("span", {
        className: "PostMatchStatIcon PostMatchItemIcon",
        children: (0, wk.jsx)(Sk.d, {
          itemName: Ck.item,
          amount: 0
        })
      }) : (0, wk.jsx)(Xk.c, {
        className: "PostMatchStatIcon",
        name: Ck.icon
      })
    }

    function Gk(kk) {
      let {
        column: ek
      } = kk;
      return (0, wk.jsxs)("span", {
        className: "PostMatchStatLabel",
        children: [(0, wk.jsx)(ik, {
          column: ek
        }), (0, wk.jsx)("span", {
          className: "PostMatchStatName",
          children: (0, wk.jsx)(Tk.c, {
            text: ek.label
          })
        })]
      })
    }
  },
  10932: (kk, ek, Ck) => {
    Ck.d(ek, {
      d: () => Pk,
      e: () => xk
    });
    var Xk = Ck(10940),
      Sk = Ck(62),
      Tk = Ck(1363),
      wk = Ck.n(Tk),
      ik = Ck(2816),
      Gk = Ck(1917),
      Vk = Ck(4689),
      Yk = Ck(2721),
      dk = Ck(10942),
      uk = Ck(10947),
      Kk = Ck(2409),
      Qk = Ck(1402);

    function Jk(kk) {
      let {
        view: ek,
        lobbyOutfits: Ck
      } = kk;
      const Tk = (0, ik.f)("players", dk.d),
        Jk = Ck ? Tk : dk.d,
        Pk = ek.advanced,
        [xk, ck] = (0, Sk.useState)((() => new Set)),
        Ak = ek.groups.flatMap((kk => kk.rows)),
        yk = (0, Sk.useRef)(null),
        {
          after: Uk
        } = (0, Kk.e)(yk, "x");
      return (0, Qk.jsx)("div", {
        ref: yk,
        className: wk()("PostMatchAdvanced", {
          MoreRight: Uk
        }),
        children: (0, Qk.jsxs)("table", {
          className: "PostMatchAdvancedTable",
          children: [(0, Qk.jsx)("thead", {
            children: (0, Qk.jsxs)("tr", {
              children: [(0, Qk.jsx)("th", {
                className: "PostMatchAdvancedCorner"
              }), Ak.map((kk => {
                var ek;
                const Ck = (0, dk.x)(kk, Jk.byId);
                return (0, Qk.jsxs)("th", {
                  className: wk()("PostMatchAdvancedPlayer", {
                    IsLocal: kk.isLocal,
                    Left: !0 === kk.left
                  }),
                  style: {
                    "--teamColour": null !== (ek = kk.colour) && void 0 !== ek ? ek : void 0
                  },
                  children: [(0, Qk.jsx)("span", {
                    className: "PostMatchAdvancedAvatar",
                    children: Ck && (0, Qk.jsx)(Vk.e, {
                      cosmetics: Ck
                    })
                  }), (0, Qk.jsx)("span", {
                    className: "PostMatchAdvancedName",
                    children: kk.name
                  }), (0, Qk.jsx)(Xk.n, {
                    row: kk
                  }), (0, Qk.jsx)(Xk.d, {
                    row: kk
                  }), (0, Qk.jsx)(Xk.e, {
                    row: kk
                  })]
                }, kk.index)
              }))]
            })
          }), (0, Qk.jsx)("tbody", {
            children: Pk.map((kk => {
              const ek = xk.has(kk.key);
              return (0, Qk.jsxs)(Sk.Fragment, {
                children: [(0, Qk.jsx)("tr", {
                  className: "PostMatchAdvancedSection",
                  children: (0, Qk.jsx)("th", {
                    colSpan: Ak.length + 1,
                    children: (0, Qk.jsxs)("button", {
                      type: "button",
                      className: "PostMatchAdvancedSectionToggle SmallTextBold",
                      "aria-expanded": !ek,
                      onClick: () => {
                        const Ck = new Set(xk);
                        ek ? Ck.delete(kk.key) : Ck.add(kk.key), ck(Ck)
                      },
                      children: [(0, Qk.jsx)(Gk.c, {
                        name: "angle-down",
                        className: wk()("PostMatchAdvancedChevron", {
                          Folded: ek
                        })
                      }), (0, Qk.jsx)(Yk.c, {
                        text: kk.label
                      })]
                    })
                  })
                }), !ek && kk.columns.map((kk => (0, Qk.jsxs)("tr", {
                  children: [(0, Qk.jsx)("th", {
                    className: "PostMatchAdvancedStat",
                    children: (0, Qk.jsx)(uk.c, {
                      column: kk
                    })
                  }), Ak.map((ek => {
                    var Ck;
                    return (0, Qk.jsx)("td", {
                      className: wk()({
                        IsLocal: ek.isLocal,
                        Left: !0 === ek.left
                      }),
                      children: (null !== (Ck = ek.stats[kk.key]) && void 0 !== Ck ? Ck : 0).toLocaleString()
                    }, ek.index)
                  }))]
                }, kk.key)))]
              }, kk.key)
            }))
          })]
        })
      })
    }
    const Pk = {
      victory: "postMatch:victory",
      defeat: "postMatch:defeat",
      draw: "postMatch:draw",
      coop: "postMatch:gameOver",
      over: "postMatch:matchOver"
    };

    function xk(kk) {
      let {
        report: ek,
        view: Ck,
        advancedOpen: Sk,
        lobbyOutfits: Tk = !0
      } = kk;
      return (0, Qk.jsxs)("div", {
        className: "PostMatchBody",
        children: [Sk && (0, Qk.jsx)(Jk, {
          view: Ck,
          lobbyOutfits: Tk
        }), !Sk && ek.columns.length > 0 && (0, Qk.jsx)(Xk.i, {
          view: Ck,
          lobbyOutfits: Tk
        })]
      })
    }
  },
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
  10993: (kk, ek, Ck) => {
    Ck.d(ek, {
      e: () => wk,
      g: () => Tk
    });
    var Xk = Ck(10969);
    let Sk = {
      open: async () => {
        throw new Error(Xk.d.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function Tk(kk) {
      Sk = kk
    }

    function wk() {
      return Sk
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
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);