export const id = 152;
export const ids = [152];
export const modules = {
  39142: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => ue,
      f: () => He,
      j: () => le,
      n: () => Qe,
      o: () => Re,
      p: () => he
    });
    var Me = Ne(64),
      qe = Ne(1665),
      ye = Ne(23);
    let Ye = !1;
    const te = new qe.e;

    function le() {
      const [ee, Pe] = (0, Me.useState)(Ye);
      return (0, Me.useEffect)((() => (Pe(Ye), te.add(Pe))), []), ee
    }
    const se = 800;

    function Qe(ee) {
      return de(ee + se)
    }
    const xe = 600;

    function Re(ee) {
      return de(ee + xe)
    }
    let Le = 0,
      me = 0;

    function he(ee) {
      (0, Me.useEffect)((() => {
        if (ee) return Xe(Le + 1, me), () => {
          Xe(Le - 1, me)
        }
      }), [ee])
    }

    function ue(ee) {
      (0, Me.useEffect)((() => {
        if (ee) return ye.d.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          ye.d.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [ee])
    }

    function He(ee) {
      (0, Me.useEffect)((() => {
        if (ee) return Xe(Le, me + 1), () => {
          Xe(Le, me - 1)
        }
      }), [ee])
    }

    function Xe(ee, Pe) {
      Le = ee, me = Pe, ye.d.set({
        isUiHiddenByPostMatch: ee > 0
      });
      const Ne = ee + Pe > 0;
      Ne !== Ye && (Ye = Ne, te.forEach((ee => {
        ee(Ne)
      })))
    }

    function de(ee) {
      const [Pe, Ne] = (0, Me.useState)(null);
      return (0, Me.useEffect)((() => {
        const Pe = ee - performance.now();
        if (Pe <= 0) return void Ne(ee);
        const Me = window.setTimeout((() => {
          Ne(ee)
        }), Pe);
        return () => {
          window.clearTimeout(Me)
        }
      }), [ee]), Pe === ee || performance.now() >= ee
    }
  },
  39123: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => qe
    });
    var Me = Ne(39129);

    function qe() {
      return (0, Me.d)("Leave current game and play recording?")
    }
  },
  39135: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => ye,
      f: () => te,
      g: () => Ye
    });
    var Me = Ne(1834),
      qe = Ne(12995);
    const ye = "Failed to load recording";

    function Ye(ee, Pe, Ne) {
      var ye;
      console.error(Pe), Me.NotificationProvider.showAlertPopup({
        title: ee,
        subtitle: null !== (ye = (0, qe.m)(Pe)) && void 0 !== ye ? ye : Ne,
        confirmText: "OK"
      })
    }

    function te(ee) {
      Ye(ye, ee, qe.e.cantOpen.text)
    }
  },
  39114: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => Re,
      e: () => xe,
      h: () => Le
    });
    var Me = Ne(64),
      qe = Ne(2640),
      ye = Ne(39121),
      Ye = Ne(459);
    const te = "Someone";
    class le {
      constructor(ee, Pe) {
        this.found = ee, this.scope = Pe, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = ee.me, this.myTeam = null === ee.me ? void 0 : ee.teams.get(ee.me), this.subject = ee.ownRecording || "me" === Pe ? ee.me : null
      }
      shows(ee) {
        const {
          me: Pe,
          myTeam: Ne
        } = this, Me = "me" === this.scope;
        switch (ee.kind) {
          case "kill":
            return !Me || ee.killer === Pe || ee.victim === Pe;
          case "death":
            return !Me || ee.victim === Pe;
          case "bed":
            return !Me || ee.breaker === Pe || ee.team === Ne;
          case "feed":
            return !Me || ee.actor === Pe || ee.targetId === Pe;
          case "armour":
            return !Me && !this.found.ownRecording || ee.player === Pe;
          case "upgrade":
            return !Me && !this.found.ownRecording || ee.team === Ne
        }
      }
      marker(ee) {
        const {
          subject: Pe
        } = this, Ne = null === Pe ? void 0 : this.myTeam;
        switch (ee.kind) {
          case "kill": {
            const Ne = ee.streak > 0 ? ` \xb7 ${ee.streak} kill streak` : "",
              Me = `${ee.finalKill?"Final kill: ":""}${this.name(ee.killer)} eliminated ${this.name(ee.victim,"you")}${Ne}`;
            if (ee.victim === Pe) return {
              tR: ee.tR,
              icon: "skull",
              tone: "bad",
              label: Me
            };
            const qe = ee.finalKill ? "star" : ee.streak > 0 ? "fire" : "swords";
            return {
              tR: ee.tR,
              icon: qe,
              tone: ee.killer === Pe ? "good" : "neutral",
              label: Me
            }
          }
          case "death":
            return {
              tR: ee.tR, icon: "skull", tone: ee.victim === Pe ? "bad" : "neutral", label: `${this.name(ee.victim)} died`
            };
          case "bed": {
            var Me;
            const qe = null === ee.breaker ? null !== (Me = ee.breakerName) && void 0 !== Me ? Me : "Something" : this.name(ee.breaker),
              ye = ee.team === this.myTeam && this.found.ownRecording ? "your bed" : `the ${(0,Ye.F)(ee.team)} bed`,
              te = ee.team === Ne ? "bad" : ee.breaker === Pe && null !== Pe ? "good" : "neutral";
            return {
              tR: ee.tR,
              icon: "hammer",
              tone: te,
              label: `${qe} broke ${ye}`
            }
          }
          case "feed": {
            const Pe = null === ee.targetId ? ee.targetName : this.name(ee.targetId, "you"),
              Ne = null === Pe ? "" : ` \u2192 ${Pe}`,
              Me = "" === ee.withItem ? "" : ` (${ee.withItem})`;
            return {
              tR: ee.tR,
              icon: "flag",
              tone: "neutral",
              label: `${this.name(ee.actor)}${Ne}${Me}`
            }
          }
          case "armour":
            return {
              tR: ee.tR, icon: "shield", tone: ee.player === Pe ? "good" : "neutral", label: `${this.name(ee.player)} got ${ee.material} armour`
            };
          case "upgrade": {
            const Pe = ee.team === this.myTeam && this.found.ownRecording ? "Your team" : `${(0,Ye.F)(ee.team)} team`;
            return {
              tR: ee.tR,
              icon: "angles-up",
              tone: ee.team === Ne ? "good" : "neutral",
              label: `${Pe} upgraded armour to ${ee.tier}`
            }
          }
        }
      }
      name(ee) {
        let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "You";
        return ee === this.me && this.found.ownRecording ? Pe : this.found.names.get(ee) || te
      }
    }
    var se = Ne(1665);
    const Qe = new class {
      constructor(ee, Pe, Ne) {
        this.scan = ee, this.replayId = Pe, this.playbackMark = Ne, this.listeners = new se.e, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
      }
      async open(ee, Pe) {
        var Ne, Me;
        const qe = ++this.opens;
        this.opening.add(qe), this.crop = null;
        const ye = this.startScan(ee, qe);
        try {
          await Pe()
        } catch (se) {
          var Ye;
          throw this.opening.delete(qe), null === (Ye = this.scanning.get(qe)) || void 0 === Ye || Ye.abort(), this.showSettled(), se
        }
        this.opening.delete(qe);
        const te = this.replayId(),
          le = this.playbackMark();
        null !== te && qe > (null !== (Ne = null === (Me = this.settled) || void 0 === Me ? void 0 : Me.open) && void 0 !== Ne ? Ne : this.shownOpen) && (this.settled = {
          open: qe,
          replayId: te,
          scan: ye,
          openedMark: le
        }), this.showSettled()
      }
      noteCrop(ee, Pe, Ne) {
        var Me;
        const qe = (null === (Me = this.shown) || void 0 === Me ? void 0 : Me.replayId) === ee ? this.shown : null;
        this.crop = qe && {
          fromId: ee,
          scan: qe.scan,
          crops: [...qe.crops, {
            start: Pe,
            end: Ne
          }]
        }, this.noteReplayId(this.replayId())
      }
      noteReplayId(ee) {
        const {
          crop: Pe
        } = this;
        null !== Pe && null !== ee && ee !== Pe.fromId && (this.crop = null, this.show(ee, Pe.scan, Pe.crops, null))
      }
      momentsFor(ee) {
        return null !== this.shown && this.shown.replayId === ee ? this.shown.moments : null
      }
      scopeFor(ee) {
        return null !== this.shown && this.shown.replayId === ee ? this.shown.scan.scope : null
      }
      openedMarkFor(ee) {
        return null !== this.shown && this.shown.replayId === ee ? this.shown.openedMark : null
      }
      chooseScope(ee, Pe) {
        var Ne;
        (null === (Ne = this.shown) || void 0 === Ne ? void 0 : Ne.replayId) === ee && (this.shown.scan.scope = Pe, this.changed())
      }
      subscribe(ee) {
        return this.listeners.add(ee)
      }
      startScan(ee, Pe) {
        const Ne = {
            found: null,
            scope: null
          },
          Me = new AbortController;
        return this.scanning.set(Pe, Me), this.scan(ee, Me.signal).then((ee => {
          var Pe;
          Ne.found = ee, (null === (Pe = this.shown) || void 0 === Pe ? void 0 : Pe.scan) === Ne && this.show(this.shown.replayId, Ne, this.shown.crops, this.shown.openedMark)
        }), (ee => {
          console.error(ee)
        })).finally((() => {
          this.scanning.delete(Pe)
        })), Ne
      }
      showSettled() {
        const {
          settled: ee
        } = this;
        if (null !== ee && ![...this.opening].some((Pe => Pe > ee.open)) && (this.settled = null, this.replayId() === ee.replayId)) {
          for (const [Pe, Ne] of this.scanning) Pe < ee.open && Ne.abort();
          this.shownOpen = ee.open, this.show(ee.replayId, ee.scan, [], ee.openedMark)
        }
      }
      show(ee, Pe, Ne, Me) {
        const qe = Pe.found && Ne.reduce(((ee, Pe) => function(ee, Pe, Ne) {
          const Me = ee.moments.filter((ee => ee.tR >= Pe && ee.tR <= Ne)).map((ee => ({
            ...ee,
            tR: ee.tR - Pe
          })));
          return {
            ...ee,
            moments: Me
          }
        }(ee, Pe.start, Pe.end)), Pe.found);
        this.shown = {
          replayId: ee,
          scan: Pe,
          crops: Ne,
          moments: qe,
          openedMark: Me
        }, this.changed()
      }
      changed() {
        this.listeners.forEach((ee => {
          ee()
        }))
      }
    }((async function(ee, Pe) {
      var Me;
      if (ee.byteLength > (null !== (Me = (0, ye.c)().maxBytes) && void 0 !== Me ? Me : 1 / 0)) return null;
      const qe = ee.slice(),
        Ye = await Ne.e(311).then((() => Ne(45534)));
      if (Pe.aborted) return null;
      const te = new Ye.default;
      return new Promise(((ee, Ne) => {
        Pe.addEventListener("abort", (() => {
          te.terminate(), ee(null)
        })), te.onmessage = Pe => {
          te.terminate(), ee(Pe.data)
        }, te.onerror = ee => {
          te.terminate(), Ne(new Error(`Reading the replay's moments failed: ${ee.message}`))
        }, te.postMessage(qe, [qe.buffer])
      }))
    }), (() => {
      var ee, Pe;
      return null !== (ee = null === (Pe = qe.gameBridge.latest("replay")) || void 0 === Pe ? void 0 : Pe.id) && void 0 !== ee ? ee : null
    }), (() => {
      var ee, Pe;
      return null !== (ee = null === (Pe = qe.gameBridge.latest("replayEdits")) || void 0 === Pe ? void 0 : Pe.playbackMark) && void 0 !== ee ? ee : null
    }));

    function xe(ee, Pe) {
      return Qe.open(ee, (() => (0, ye.c)().open(ee, Pe)))
    }

    function Re(ee, Pe, Ne) {
      Qe.noteCrop(ee, Pe, Ne)
    }

    function Le(ee) {
      const [, Pe] = (0, Me.useReducer)((ee => ee + 1), 0);
      (0, Me.useEffect)((() => (Pe(), Qe.subscribe(Pe))), []), (0, Me.useEffect)((() => {
        Qe.noteReplayId(ee)
      }), [ee]);
      const Ne = Qe.momentsFor(ee),
        qe = Qe.openedMarkFor(ee),
        ye = Qe.scopeFor(ee),
        Ye = null === Ne || null === Ne.me ? "all" : null !== ye && void 0 !== ye ? ye : Ne.ownRecording ? "me" : "all",
        se = (0, Me.useMemo)((() => null === Ne ? [] : function(ee, Pe) {
          const Ne = new le(ee, null === ee.me ? "all" : Pe);
          return ee.moments.filter((ee => Ne.shows(ee))).map((ee => Ne.marker(ee)))
        }(Ne, Ye)), [Ne, Ye]),
        xe = (0, Me.useCallback)((Pe => {
          null !== ee && Qe.chooseScope(ee, Pe)
        }), [ee]);
      return (0, Me.useMemo)((() => {
        if (null === Ne || 0 === Ne.moments.length) return null;
        const ee = null === Ne.me ? null : Ne.ownRecording ? "Me" : Ne.names.get(Ne.me) || te,
          Pe = Ne.ownRecording ? null : qe;
        return {
          markers: se,
          followed: ee,
          scope: Ye,
          onScopeChange: xe,
          gameMark: Pe
        }
      }), [Ne, se, xe, qe, Ye])
    }
  },
  39109: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => ye
    });
    var Me = Ne(2705),
      qe = Ne(6654);

    function ye() {
      const ee = (0, qe.j)(),
        Pe = (0, Me.i)("replay", (ee => null !== ee));
      return ee || Pe
    }
  },
  39111: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => me,
      g: () => he,
      k: () => ue
    });
    var Me = Ne(2640),
      qe = Ne(2676),
      ye = Ne(12989),
      Ye = Ne(12995),
      te = Ne(6654),
      le = Ne(39114),
      se = Ne(39123),
      Qe = Ne(39132),
      xe = Ne(2197);
    let Re = !1;
    const Le = new Set;

    function me(ee) {
      return Le.has(ee)
    }
    async function he(ee) {
      await de(await (0, ye.e)(ee))
    }
    async function ue(ee, Pe) {
      if (!Re && He(ee)) {
        Re = !0;
        try {
          if (!await (0, se.c)() || !He(ee)) return;
          const Me = await (0, ye.e)(ee).catch((Pe => {
            var Ne;
            Pe instanceof Error && Pe.message === Ye.e.matchNotKept.text && (Le.add(ee), (null === (Ne = qe.b.values.matchReplay) || void 0 === Ne ? void 0 : Ne.key) === ee && qe.b.apply({
              matchReplay: null
            }));
            throw Pe
          }));
          if (!He(ee)) return;
          (0, xe.e)();
          const {
            pathname: te,
            search: le
          } = window.location;
          te.startsWith("/play/") && (0, Qe.i)(te + le);
          try {
            await de({
              bytes: Me.bytes,
              source: {
                ...Me.source,
                followEntityId: Pe
              }
            })
          } catch (Ne) {
            throw Xe() && (0, Qe.i)("/"), Ne
          }
        } finally {
          Re = !1
        }
      }
    }

    function He(ee) {
      var Pe;
      return (null === (Pe = qe.b.values.matchReplay) || void 0 === Pe ? void 0 : Pe.key) === ee && Xe() && !(0, te.e)()
    }

    function Xe() {
      const {
        websocketUrl: ee,
        replay: Pe
      } = Me.gameBridge.latest("connectedGame");
      return null !== ee && !Pe
    }
    async function de(ee) {
      (0, te.h)(!0), await (0, le.e)(ee.bytes, ee.source), Me.gameBridge.send("setReplayPlaying", !0)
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
  38885: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      d: () => ye
    });
    var Me = Ne(7038),
      qe = Ne(7020);

    function ye(ee) {
      let {
        children: Pe,
        showing: Ne,
        globallyUniqueKey: ye,
        alwaysMountChildren: Ye = !1,
        doGameplayStartStopOnShow: te = !0,
        keepsMovement: le = !1
      } = ee;
      return (0, qe.e)(!0, Ne, ye, le), (0, Me.d)(te, Ne), Ne || Ye ? Pe : null
    }
  },
  12989: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      e: () => he,
      g: () => me,
      h: () => Le,
      l: () => Re
    });
    const Me = {
      reason: "matchNotKept"
    };
    const qe = "replays/m/",
      ye = "A-Za-z0-9_",
      Ye = new RegExp(`^${qe.replace(/\//g,"\\/")}\\d{8}\\/[${ye}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var te = Ne(742),
      le = Ne(2006),
      se = Ne(114),
      Qe = Ne(1464),
      xe = Ne(12995);

    function Re() {
      const ee = se.currentUrl.getSearchParam(se.MATCH_REPLAY_PARAM);
      return null === ee ? null : (se.currentUrl.removeSearchParam(se.MATCH_REPLAY_PARAM), function(ee) {
        return "string" === typeof ee && Ye.test(ee)
      }(ee) ? ee : null)
    }

    function Le() {
      return se.currentUrl.getSearchParam(se.MATCH_REPLAY_PARAM)
    }

    function me(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Le();
      if (null === Pe) return ee;
      const Ne = new URL(ee, window.location.origin);
      return Ne.searchParams.set(se.MATCH_REPLAY_PARAM, Pe), Ne.pathname + Ne.search + Ne.hash
    }
    async function he(ee) {
      (0, xe.k)(xe.e.matchDownloading);
      try {
        return {
          bytes: await le.c.getMatchReplay(await Qe.userContextManager.getCurrentUserContext(), ee),
          source: {
            fileName: ee.slice(ee.lastIndexOf("/") + 1)
          }
        }
      } catch (Ne) {
        const ee = Ne instanceof te.b && 435 === Ne.httpCode && ("object" === typeof(Pe = Ne.responseBody) && null !== Pe && Pe.reason === Me.reason) ? xe.e.matchNotKept : xe.e.matchDownloadFailed;
        throw new Error(ee.text, {
          cause: Ne
        })
      } finally {
        (0, xe.g)(xe.e.matchDownloading)
      }
      var Pe
    }
  },
  12851: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => le
    });
    var Me = Ne(23),
      qe = Ne(3044),
      ye = Ne(1834),
      Ye = Ne(1889),
      te = Ne(6724);
    const le = async () => {
      if ((0, Ye.j)()) {
        if (!0 !== await ye.NotificationProvider.showPromptPopup({
            title: "controller:menusLeaveGameTitle",
            confirmText: "controller:menusLeaveGameLeave",
            cancelText: "controller:menusLeaveGameStay",
            tone: "destructive"
          }).getResult() || "inGame" !== Me.d.get("gameState")) return
      }
      const ee = await (0, te.d)();
      "stay" !== ee && "inGame" === Me.d.get("gameState") && ("save" === ee && (0, te.g)(), (0, qe.g)())
    }
  },
  39132: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      b: () => te,
      e: () => ye,
      i: () => qe
    });
    let Me = "/";

    function qe(ee) {
      Me = ee
    }

    function ye() {
      return Me
    }
    let Ye = !1;
    async function te(ee, Pe) {
      if (!Ye) {
        Ye = !0;
        try {
          const [{
            reloadBloxd: Me
          }, {
            NotificationProvider: qe
          }] = await Promise.all([Promise.resolve().then((() => Ne(2398))), Promise.resolve().then((() => Ne(1834)))]);
          if (!ee || !0 === await qe.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              tone: "destructive",
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void Me(Pe)
        } catch (Me) {
          console.error("Leaving the replay failed", Me)
        }
        Ye = !1
      }
    }
  },
  39129: (ee, Pe, Ne) => {
    Ne.d(Pe, {
      c: () => ye,
      d: () => Ye
    });
    var Me = Ne(2640),
      qe = Ne(1834);
    async function ye(ee) {
      return !0 === await qe.NotificationProvider.showPromptPopup({
        title: ee,
        confirmText: "general:yes",
        cancelText: "general:no"
      }).getResult()
    }
    async function Ye(ee) {
      return null === Me.gameBridge.latest("connectedGame").websocketUrl || ye(ee)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);