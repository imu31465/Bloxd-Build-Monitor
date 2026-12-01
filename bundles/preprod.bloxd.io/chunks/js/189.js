export const id = 189;
export const ids = [189];
export const modules = {
  36173: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => VF,
      g: () => EF,
      k: () => nF,
      l: () => dF
    });
    var HF = pF(51),
      oF = pF(344),
      vF = pF(3549),
      WF = pF(1665),
      tF = pF(1550),
      KF = pF(1314),
      zF = pF(20),
      CF = pF(2259),
      qF = pF(5291),
      gF = pF(36179),
      iF = pF(36206);
    const lF = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function sF(FF, jF) {
      const pF = 0 === FF.kills ? null : jF(1 === FF.kills && FF.finalKill ? "postMatch:potgFinalKill" : lF[Math.min(FF.kills, lF.length - 1)]);
      if (0 === FF.beds) return null !== pF && void 0 !== pF ? pF : "";
      if (null === pF) return 1 === FF.beds ? jF("postMatch:potgBedBreak") : jF("postMatch:potgBedBreaks", {
        count: String(FF.beds)
      });
      const HF = 1 === FF.beds ? jF("postMatch:potgBedBreakJoined") : jF("postMatch:potgBedBreaks", {
        count: String(FF.beds)
      });
      return jF("postMatch:potgKillsAndBeds", {
        kills: pF,
        beds: HF
      })
    }
    var ZF = pF(36211),
      yF = pF(1659),
      JF = pF(36217),
      RF = pF(3681),
      DF = pF(5324),
      hF = pF(23);
    const bF = "--below-hud",
      OF = `.InGameUi .${JF.i}`,
      YF = [`${OF} .UiRequests`, `${OF} .${DF.d}`, ".InGameUi .ChatInputWrapper"],
      XF = [".InGameUi .Chat"],
      QF = "data-hidden-under-hud";

    function mF(FF, jF) {
      (0, HF.useLayoutEffect)((() => {
        const pF = FF.current;
        if (!jF || null === pF) return;
        const HF = new ResizeObserver((() => {
          WF()
        }));
        let oF = [];

        function vF(FF) {
          return FF.map((FF => document.querySelector(FF))).filter((FF => null !== FF))
        }

        function WF() {
          var FF;
          const jF = function() {
              const FF = vF(YF),
                jF = [...FF, ...vF(XF)];
              for (const pF of jF) oF.includes(pF) || HF.observe(pF);
              for (const pF of oF) jF.includes(pF) || HF.unobserve(pF);
              return oF = jF, FF
            }(),
            WF = pF.offsetParent;
          if (pF.style.removeProperty(bF), pF.removeAttribute(QF), null === WF) return;
          const tF = pF.getBoundingClientRect(),
            KF = WF.getBoundingClientRect(),
            zF = function(FF, jF, pF) {
              const HF = jF.filter((jF => jF.height > 0 && jF.left < FF.right && jF.right > FF.left));
              let oF = FF.top,
                vF = !1;
              for (let WF = 0; WF <= HF.length; WF++) {
                const jF = oF + FF.height,
                  pF = HF.filter((FF => FF.top < jF && FF.bottom + JF.d > oF));
                if (0 === pF.length) break;
                oF = Math.max(...pF.map((FF => FF.bottom + JF.d))), vF = !0
              }
              return vF ? Math.ceil(oF - pF.top) : null
            }(tF, jF.map((FF => FF.getBoundingClientRect())), KF);
          if (null === zF) return;
          pF.style.setProperty(bF, `${zF}px`);
          const CF = null === (FF = document.querySelector(".InGameUi .JoystickBase")) || void 0 === FF ? void 0 : FF.getBoundingClientRect(),
            qF = KF.top + zF;
          (void 0 !== CF && CF.height > 0 && CF.left < tF.right && CF.right > tF.left && CF.top < qF + tF.height && CF.bottom > qF || zF + tF.height > .5 * KF.height + JF.d) && pF.setAttribute(QF, "")
        }
        HF.observe(pF);
        const tF = document.querySelector(OF);
        null !== tF && HF.observe(tF), WF();
        const KF = setInterval(WF, 1e3);
        window.addEventListener("resize", WF);
        const zF = (0, hF.p)(RF.c, WF);
        return () => {
          HF.disconnect(), clearInterval(KF), window.removeEventListener("resize", WF), zF(), pF.style.removeProperty(bF), pF.removeAttribute(QF)
        }
      }), [FF, jF])
    }
    var IF = pF(2355),
      MF = (pF(2271), pF(1429));
    let TF = null;
    const LF = new Set;

    function xF(FF) {
      TF = FF;
      for (const jF of LF) jF()
    }

    function fF() {
      const FF = dF(),
        jF = function() {
          const [FF, jF] = (0, HF.useState)(TF);
          return (0, HF.useEffect)((() => {
            const FF = () => {
              jF(TF)
            };
            return LF.add(FF), FF(), () => {
              LF.delete(FF)
            }
          }), []), FF
        }(),
        pF = (0, ZF.e)(),
        oF = (0, qF.h)(),
        vF = null !== (0, CF.h)("replay"),
        {
          isUiHidden: WF
        } = (0, zF.p)(["isUiHidden"]);
      return null === FF || jF === FF.key || pF || oF || vF || WF ? null : FF
    }

    function aF() {
      const {
        isTouchScreen: FF,
        openEverythingMenuName: jF
      } = (0, zF.p)(["isTouchScreen", "openEverythingMenuName"]);
      return !FF && null !== jF && jF !== oF.q.SHOP
    }
    const VF = (0, HF.memo)((function() {
      const FF = fF(),
        jF = aF(),
        pF = null !== FF && !jF,
        oF = (0, HF.useRef)(null);
      mF(oF, pF);
      const [vF, WF] = (0, HF.useState)(null);
      (0, IF.g)(vF);
      const tF = (0, HF.useCallback)((FF => {
        oF.current = FF, WF(FF)
      }), []);
      return pF ? (0, MF.jsx)("div", {
        ref: tF,
        className: "MatchReplayCardStandalone",
        children: (0, MF.jsx)(nF, {
          offer: FF,
          escHint: !0,
          close: () => {
            xF(FF.key)
          }
        })
      }) : null
    }));

    function EF() {
      const FF = fF(),
        jF = aF(),
        {
          crosshairGameView: pF
        } = (0, zF.p)(["crosshairGameView"]);
      return null === FF || !jF || pF ? null : (0, MF.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, MF.jsx)(nF, {
          offer: FF,
          close: () => {
            xF(FF.key)
          }
        })
      })
    }

    function dF() {
      const FF = (0, vF.h)("matchReplay");
      return null !== FF && (0, gF.b)(FF.key) ? null : FF
    }

    function nF(FF) {
      let {
        offer: jF,
        close: pF,
        escHint: HF = !1,
        wrapTitle: oF = !1
      } = FF;
      const {
        t: vF
      } = (0, KF.C)(), CF = (0, yF.j)("pointerLockUpdate", Boolean(document.pointerLockElement)), {
        isTouchScreen: qF
      } = (0, zF.p)(["isTouchScreen"]);
      return (0, MF.jsxs)("div", {
        className: oF ? "MatchReplayCard MatchReplayCardWraps" : "MatchReplayCard",
        children: [null !== jF.play && (0, MF.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, MF.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: vF("postMatch:playOfTheGame", {
              name: jF.play.name
            })
          }), (0, MF.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: sF(jF.play, vF)
          })]
        }), (0, MF.jsxs)(WF.g, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            (0, gF.i)(jF.key).catch(iF.d)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [HF && CF && !qF && (0, MF.jsx)("div", {
            className: "KeyboardButtonRepresentation MatchReplayCardKey",
            children: "Esc"
          }), (0, MF.jsx)(tF.e, {
            name: "play"
          }), " ", null !== jF.play ? vF("postMatch:watch") : vF("postMatch:watchMatch")]
        }), void 0 !== pF && (0, MF.jsx)(WF.h, {
          className: "MatchReplayCardClose",
          onClick: pF,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  36211: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => lF,
      e: () => KF,
      f: () => CF,
      h: () => iF
    });
    var HF = pF(51),
      oF = pF(1441),
      vF = pF(20);
    let WF = !1;
    const tF = new oF.b;

    function KF() {
      const [FF, jF] = (0, HF.useState)(WF);
      return (0, HF.useEffect)((() => (jF(WF), tF.add(jF))), []), FF
    }
    const zF = 800;

    function CF(FF) {
      return function(FF) {
        const [jF, pF] = (0, HF.useState)((() => performance.now() >= FF));
        return (0, HF.useEffect)((() => {
          const jF = FF - performance.now();
          if (jF <= 0) return void pF(!0);
          const HF = window.setTimeout((() => {
            pF(!0)
          }), jF);
          return () => {
            window.clearTimeout(HF)
          }
        }), [FF]), jF
      }(FF + zF)
    }
    let qF = 0,
      gF = 0;

    function iF(FF) {
      (0, HF.useEffect)((() => {
        if (FF) return sF(qF + 1, gF), () => {
          sF(qF - 1, gF)
        }
      }), [FF])
    }

    function lF(FF) {
      (0, HF.useEffect)((() => {
        if (FF) return sF(qF, gF + 1), () => {
          sF(qF, gF - 1)
        }
      }), [FF])
    }

    function sF(FF, jF) {
      qF = FF, gF = jF, vF.e.set({
        isUiHiddenByPostMatch: FF > 0
      });
      const pF = FF + jF > 0;
      pF !== WF && (WF = pF, tF.forEach((FF => {
        FF(pF)
      })))
    }
  },
  36197: (FF, jF, pF) => {
    pF.d(jF, {
      c: () => vF
    });
    var HF = pF(2223),
      oF = pF(1571);
    async function vF() {
      if (null === HF.gameBridge.latest("connectedGame").websocketUrl) return !0;
      return !0 === await oF.NotificationProvider.showPromptPopup({
        title: "Leave current game and play recording?",
        confirmText: "Yes",
        cancelText: "No"
      }).getResult()
    }
  },
  36206: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => vF,
      d: () => tF,
      g: () => WF
    });
    var HF = pF(1571),
      oF = pF(10486);
    const vF = "Failed to load recording";

    function WF(FF, jF, pF) {
      var vF;
      console.error(jF), HF.NotificationProvider.showAlertPopup({
        title: FF,
        subtitle: null !== (vF = (0, oF.o)(jF)) && void 0 !== vF ? vF : pF,
        confirmText: "OK"
      })
    }

    function tF(FF) {
      WF(vF, FF, oF.c.cantOpen.text)
    }
  },
  36182: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => gF,
      f: () => qF,
      i: () => iF
    });
    var HF = pF(51),
      oF = pF(2223),
      vF = pF(36190),
      WF = pF(362);
    const tF = "Someone";
    class KF {
      constructor(FF, jF) {
        this.found = FF, this.scope = jF, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = FF.me, this.myTeam = null === FF.me ? void 0 : FF.teams.get(FF.me), this.subject = FF.ownRecording || "me" === jF ? FF.me : null
      }
      shows(FF) {
        const {
          me: jF,
          myTeam: pF
        } = this, HF = "me" === this.scope;
        switch (FF.kind) {
          case "kill":
            return !HF || FF.killer === jF || FF.victim === jF;
          case "death":
            return !HF || FF.victim === jF;
          case "bed":
            return !HF || FF.breaker === jF || FF.team === pF;
          case "feed":
            return !HF || FF.actor === jF || FF.targetId === jF;
          case "armour":
            return !HF && !this.found.ownRecording || FF.player === jF;
          case "upgrade":
            return !HF && !this.found.ownRecording || FF.team === pF
        }
      }
      marker(FF) {
        const {
          subject: jF
        } = this, pF = null === jF ? void 0 : this.myTeam;
        switch (FF.kind) {
          case "kill": {
            const pF = FF.streak > 0 ? ` \xb7 ${FF.streak} kill streak` : "",
              HF = `${FF.finalKill?"Final kill: ":""}${this.name(FF.killer)} eliminated ${this.name(FF.victim,"you")}${pF}`;
            if (FF.victim === jF) return {
              Mq: FF.Mq,
              icon: "skull",
              tone: "bad",
              label: HF
            };
            const oF = FF.finalKill ? "star" : FF.streak > 0 ? "fire" : "swords";
            return {
              Mq: FF.Mq,
              icon: oF,
              tone: FF.killer === jF ? "good" : "neutral",
              label: HF
            }
          }
          case "death":
            return {
              Mq: FF.Mq, icon: "skull", tone: FF.victim === jF ? "bad" : "neutral", label: `${this.name(FF.victim)} died`
            };
          case "bed": {
            var HF;
            const oF = null === FF.breaker ? null !== (HF = FF.breakerName) && void 0 !== HF ? HF : "Something" : this.name(FF.breaker),
              vF = FF.team === this.myTeam && this.found.ownRecording ? "your bed" : `the ${(0,WF.N)(FF.team)} bed`,
              tF = FF.team === pF ? "bad" : FF.breaker === jF && null !== jF ? "good" : "neutral";
            return {
              Mq: FF.Mq,
              icon: "hammer",
              tone: tF,
              label: `${oF} broke ${vF}`
            }
          }
          case "feed": {
            const jF = null === FF.targetId ? FF.targetName : this.name(FF.targetId, "you"),
              pF = null === jF ? "" : ` \u2192 ${jF}`,
              HF = "" === FF.withItem ? "" : ` (${FF.withItem})`;
            return {
              Mq: FF.Mq,
              icon: "flag",
              tone: "neutral",
              label: `${this.name(FF.actor)}${pF}${HF}`
            }
          }
          case "armour":
            return {
              Mq: FF.Mq, icon: "shield", tone: FF.player === jF ? "good" : "neutral", label: `${this.name(FF.player)} got ${FF.material} armour`
            };
          case "upgrade": {
            const jF = FF.team === this.myTeam && this.found.ownRecording ? "Your team" : `${(0,WF.N)(FF.team)} team`;
            return {
              Mq: FF.Mq,
              icon: "angles-up",
              tone: FF.team === pF ? "good" : "neutral",
              label: `${jF} upgraded armour to ${FF.tier}`
            }
          }
        }
      }
      name(FF) {
        let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "You";
        return FF === this.me && this.found.ownRecording ? jF : this.found.names.get(FF) || tF
      }
    }
    var zF = pF(1441);
    const CF = new class {
      constructor(FF, jF, pF) {
        this.scan = FF, this.replayId = jF, this.playbackMark = pF, this.listeners = new zF.b, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
      }
      async open(FF, jF) {
        var pF, HF;
        const oF = ++this.opens;
        this.opening.add(oF), this.crop = null;
        const vF = this.startScan(FF, oF);
        try {
          await jF()
        } catch (zF) {
          var WF;
          throw this.opening.delete(oF), null === (WF = this.scanning.get(oF)) || void 0 === WF || WF.abort(), this.showSettled(), zF
        }
        this.opening.delete(oF);
        const tF = this.replayId(),
          KF = this.playbackMark();
        null !== tF && oF > (null !== (pF = null === (HF = this.settled) || void 0 === HF ? void 0 : HF.open) && void 0 !== pF ? pF : this.shownOpen) && (this.settled = {
          open: oF,
          replayId: tF,
          scan: vF,
          openedMark: KF
        }), this.showSettled()
      }
      noteCrop(FF, jF, pF) {
        var HF;
        const oF = (null === (HF = this.shown) || void 0 === HF ? void 0 : HF.replayId) === FF ? this.shown : null;
        this.crop = oF && {
          fromId: FF,
          scan: oF.scan,
          crops: [...oF.crops, {
            start: jF,
            end: pF
          }]
        }, this.noteReplayId(this.replayId())
      }
      noteReplayId(FF) {
        const {
          crop: jF
        } = this;
        null !== jF && null !== FF && FF !== jF.fromId && (this.crop = null, this.show(FF, jF.scan, jF.crops, null))
      }
      momentsFor(FF) {
        return null !== this.shown && this.shown.replayId === FF ? this.shown.moments : null
      }
      scopeFor(FF) {
        return null !== this.shown && this.shown.replayId === FF ? this.shown.scan.scope : null
      }
      openedMarkFor(FF) {
        return null !== this.shown && this.shown.replayId === FF ? this.shown.openedMark : null
      }
      chooseScope(FF, jF) {
        var pF;
        (null === (pF = this.shown) || void 0 === pF ? void 0 : pF.replayId) === FF && (this.shown.scan.scope = jF, this.changed())
      }
      subscribe(FF) {
        return this.listeners.add(FF)
      }
      startScan(FF, jF) {
        const pF = {
            found: null,
            scope: null
          },
          HF = new AbortController;
        return this.scanning.set(jF, HF), this.scan(FF, HF.signal).then((FF => {
          var jF;
          pF.found = FF, (null === (jF = this.shown) || void 0 === jF ? void 0 : jF.scan) === pF && this.show(this.shown.replayId, pF, this.shown.crops, this.shown.openedMark)
        }), (FF => {
          console.error(FF)
        })).finally((() => {
          this.scanning.delete(jF)
        })), pF
      }
      showSettled() {
        const {
          settled: FF
        } = this;
        if (null !== FF && ![...this.opening].some((jF => jF > FF.open)) && (this.settled = null, this.replayId() === FF.replayId)) {
          for (const [jF, pF] of this.scanning) jF < FF.open && pF.abort();
          this.shownOpen = FF.open, this.show(FF.replayId, FF.scan, [], FF.openedMark)
        }
      }
      show(FF, jF, pF, HF) {
        const oF = jF.found && pF.reduce(((FF, jF) => function(FF, jF, pF) {
          const HF = FF.moments.filter((FF => FF.Mq >= jF && FF.Mq <= pF)).map((FF => ({
            ...FF,
            Mq: FF.Mq - jF
          })));
          return {
            ...FF,
            moments: HF
          }
        }(FF, jF.start, jF.end)), jF.found);
        this.shown = {
          replayId: FF,
          scan: jF,
          crops: pF,
          moments: oF,
          openedMark: HF
        }, this.changed()
      }
      changed() {
        this.listeners.forEach((FF => {
          FF()
        }))
      }
    }((async function(FF, jF) {
      var HF;
      if (FF.byteLength > (null !== (HF = (0, vF.c)().maxBytes) && void 0 !== HF ? HF : 1 / 0)) return null;
      const oF = FF.slice(),
        WF = await pF.e(252).then((() => pF(43796)));
      if (jF.aborted) return null;
      const tF = new WF.default;
      return new Promise(((FF, pF) => {
        jF.addEventListener("abort", (() => {
          tF.terminate(), FF(null)
        })), tF.onmessage = jF => {
          tF.terminate(), FF(jF.data)
        }, tF.onerror = FF => {
          tF.terminate(), pF(new Error(`Reading the replay's moments failed: ${FF.message}`))
        }, tF.postMessage(oF, [oF.buffer])
      }))
    }), (() => {
      var FF, jF;
      return null !== (FF = null === (jF = oF.gameBridge.latest("replay")) || void 0 === jF ? void 0 : jF.id) && void 0 !== FF ? FF : null
    }), (() => {
      var FF, jF;
      return null !== (FF = null === (jF = oF.gameBridge.latest("replayEdits")) || void 0 === jF ? void 0 : jF.playbackMark) && void 0 !== FF ? FF : null
    }));

    function qF(FF, jF) {
      return CF.open(FF, (() => (0, vF.c)().open(FF, jF)))
    }

    function gF(FF, jF, pF) {
      CF.noteCrop(FF, jF, pF)
    }

    function iF(FF) {
      const [, jF] = (0, HF.useReducer)((FF => FF + 1), 0);
      (0, HF.useEffect)((() => (jF(), CF.subscribe(jF))), []), (0, HF.useEffect)((() => {
        CF.noteReplayId(FF)
      }), [FF]);
      const pF = CF.momentsFor(FF),
        oF = CF.openedMarkFor(FF),
        vF = CF.scopeFor(FF),
        WF = null === pF || null === pF.me ? "all" : null !== vF && void 0 !== vF ? vF : pF.ownRecording ? "me" : "all",
        zF = (0, HF.useMemo)((() => null === pF ? [] : function(FF, jF) {
          const pF = new KF(FF, null === FF.me ? "all" : jF);
          return FF.moments.filter((FF => pF.shows(FF))).map((FF => pF.marker(FF)))
        }(pF, WF)), [pF, WF]),
        qF = (0, HF.useCallback)((jF => {
          null !== FF && CF.chooseScope(FF, jF)
        }), [FF]);
      return (0, HF.useMemo)((() => {
        if (null === pF || 0 === pF.moments.length) return null;
        const FF = null === pF.me ? null : pF.ownRecording ? "Me" : pF.names.get(pF.me) || tF,
          jF = pF.ownRecording ? null : oF;
        return {
          markers: zF,
          followed: FF,
          scope: WF,
          onScopeChange: qF,
          gameMark: jF
        }
      }), [pF, zF, qF, oF, WF])
    }
  },
  36179: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => lF,
      f: () => sF,
      i: () => ZF
    });
    var HF = pF(2223),
      oF = pF(2247),
      vF = pF(10483),
      WF = pF(10486),
      tF = pF(5291),
      KF = pF(36182),
      zF = pF(36197),
      CF = pF(36199),
      qF = pF(1866);
    let gF = !1;
    const iF = new Set;

    function lF(FF) {
      return iF.has(FF)
    }
    async function sF(FF) {
      await RF(await (0, vF.b)(FF))
    }
    async function ZF(FF) {
      if (!gF && yF(FF)) {
        gF = !0;
        try {
          if (!await (0, zF.c)() || !yF(FF)) return;
          const pF = await (0, vF.b)(FF).catch((jF => {
            var pF;
            jF instanceof Error && jF.message === WF.c.matchNotKept.text && (iF.add(FF), (null === (pF = oF.c.values.matchReplay) || void 0 === pF ? void 0 : pF.key) === FF && oF.c.apply({
              matchReplay: null
            }));
            throw jF
          }));
          if (!yF(FF)) return;
          (0, qF.c)();
          const {
            pathname: HF,
            search: tF
          } = window.location;
          HF.startsWith("/play/") && (0, CF.k)(HF + tF);
          try {
            await RF(pF)
          } catch (jF) {
            throw JF() && (0, CF.k)("/"), jF
          }
        } finally {
          gF = !1
        }
      }
    }

    function yF(FF) {
      var jF;
      return (null === (jF = oF.c.values.matchReplay) || void 0 === jF ? void 0 : jF.key) === FF && JF() && !(0, tF.e)()
    }

    function JF() {
      const {
        websocketUrl: FF,
        replay: jF
      } = HF.gameBridge.latest("connectedGame");
      return null !== FF && !jF
    }
    async function RF(FF) {
      (0, tF.g)(!0), await (0, KF.f)(FF.bytes, FF.source), HF.gameBridge.send("setReplayPlaying", !0)
    }
  },
  36028: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => vF
    });
    var HF = pF(5696),
      oF = pF(5701);

    function vF(FF) {
      let {
        children: jF,
        showing: pF,
        globallyUniqueKey: vF,
        alwaysMountChildren: WF = !1,
        doGameplayStartStopOnShow: tF = !0,
        keepsMovement: KF = !1
      } = FF;
      return (0, oF.b)(!0, pF, vF, KF), (0, HF.d)(tF, pF), pF || WF ? jF : null
    }
  },
  36217: (FF, jF, pF) => {
    pF.d(jF, {
      d: () => KF,
      f: () => zF,
      i: () => CF,
      j: () => qF,
      m: () => sF
    });
    var HF = pF(51),
      oF = pF(4608),
      vF = pF(2355),
      WF = pF(3681),
      tF = pF(23);
    const KF = 8,
      zF = "InGameHeaderContainer",
      CF = "TopRightElements";

    function qF(FF) {
      const [jF] = (0, oF.c)(), [pF, WF] = (0, HF.useState)(!1);
      return (0, HF.useLayoutEffect)((() => {
        if (!FF) return;
        const jF = document.querySelector(`.${zF}`),
          pF = document.querySelector(`.${CF}`),
          HF = () => {
            const HF = FF.getBoundingClientRect(),
              oF = jF ? jF.getBoundingClientRect().right : 0,
              vF = pF ? pF.getBoundingClientRect().left : window.innerWidth,
              tF = HF.left < oF + KF,
              zF = HF.right > vF - KF;
            WF(tF || zF)
          };
        HF();
        const oF = new ResizeObserver(HF);
        return oF.observe(FF), jF && oF.observe(jF), pF && oF.observe(pF), () => {
          oF.disconnect()
        }
      }), [FF, jF]), (0, vF.g)(FF, {
        placement: pF
      }), pF
    }
    const gF = `.InGameUi .${zF}`,
      iF = [gF, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      lF = 1e3;

    function sF(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : FF,
        pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [oF, zF] = (0, HF.useState)(null);
      return (0, HF.useLayoutEffect)((() => {
        if (!FF) return;
        const HF = new ResizeObserver((() => {
          vF()
        }));
        HF.observe(FF), jF && jF !== FF && HF.observe(jF);
        let oF = [];

        function vF() {
          var vF, WF, tF;
          const CF = FF.getBoundingClientRect(),
            qF = function() {
              const FF = iF.map((FF => document.querySelector(FF))).filter((FF => null !== FF));
              for (const jF of FF) oF.includes(jF) || HF.observe(jF);
              for (const jF of oF) FF.includes(jF) || HF.unobserve(jF);
              return oF = FF, FF
            }(),
            lF = qF.filter((FF => {
              const jF = FF.getBoundingClientRect();
              return jF.width > 0 && jF.height > 0 && CF.left < jF.right + KF && CF.right > jF.left - KF
            }));
          if (0 === lF.length && !pF) return void zF(null);
          const sF = qF.find((FF => FF.matches(gF))),
            ZF = Math.max(null !== (vF = null === sF || void 0 === sF ? void 0 : sF.getBoundingClientRect().bottom) && void 0 !== vF ? vF : 0, ...lF.map((FF => FF.getBoundingClientRect().bottom))),
            yF = null !== (WF = null === jF || void 0 === jF || null === (tF = jF.offsetParent) || void 0 === tF ? void 0 : tF.getBoundingClientRect().top) && void 0 !== WF ? WF : 0;
          zF(Math.ceil(ZF + KF / 2) - Math.round(yF))
        }
        const CF = setInterval(vF, lF);
        vF(), window.addEventListener("resize", vF);
        const qF = (0, tF.p)(WF.c, vF);
        return () => {
          HF.disconnect(), clearInterval(CF), window.removeEventListener("resize", vF), qF()
        }
      }), [FF, jF, pF]), (0, vF.g)(FF, {
        placement: oF
      }), oF
    }
  },
  10483: (FF, jF, pF) => {
    pF.d(jF, {
      b: () => sF,
      e: () => lF,
      i: () => iF,
      k: () => gF
    });
    const HF = {
      reason: "matchNotKept"
    };
    const oF = "replays/m/",
      vF = "A-Za-z0-9_",
      WF = new RegExp(`^${oF.replace(/\//g,"\\/")}\\d{8}\\/[${vF}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var tF = pF(147),
      KF = pF(1712),
      zF = pF(95),
      CF = pF(1252),
      qF = pF(10486);

    function gF() {
      const FF = zF.currentUrl.getSearchParam(zF.MATCH_REPLAY_PARAM);
      return null === FF ? null : (zF.currentUrl.removeSearchParam(zF.MATCH_REPLAY_PARAM), function(FF) {
        return "string" === typeof FF && WF.test(FF)
      }(FF) ? FF : null)
    }

    function iF() {
      return zF.currentUrl.getSearchParam(zF.MATCH_REPLAY_PARAM)
    }

    function lF(FF) {
      let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iF();
      if (null === jF) return FF;
      const pF = new URL(FF, window.location.origin);
      return pF.searchParams.set(zF.MATCH_REPLAY_PARAM, jF), pF.pathname + pF.search + pF.hash
    }
    async function sF(FF) {
      (0, qF.k)(qF.c.matchDownloading);
      try {
        return {
          bytes: await KF.e.getMatchReplay(await CF.userContextManager.getCurrentUserContext(), FF),
          source: {
            fileName: FF.slice(FF.lastIndexOf("/") + 1)
          }
        }
      } catch (pF) {
        const FF = pF instanceof tF.e && 435 === pF.httpCode && ("object" === typeof(jF = pF.responseBody) && null !== jF && jF.reason === HF.reason) ? qF.c.matchNotKept : qF.c.matchDownloadFailed;
        throw new Error(FF.text, {
          cause: pF
        })
      } finally {
        (0, qF.g)(qF.c.matchDownloading)
      }
      var jF
    }
  },
  36199: (FF, jF, pF) => {
    pF.d(jF, {
      e: () => tF,
      i: () => vF,
      k: () => oF
    });
    let HF = "/";

    function oF(FF) {
      HF = FF
    }

    function vF() {
      return HF
    }
    let WF = !1;
    async function tF(FF, jF) {
      if (!WF) {
        WF = !0;
        try {
          const [{
            reloadBloxd: HF
          }, {
            NotificationProvider: oF
          }] = await Promise.all([Promise.resolve().then((() => pF(2007))), Promise.resolve().then((() => pF(1571)))]);
          if (!FF || !0 === await oF.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void HF(jF)
        } catch (HF) {
          console.error("Leaving the replay failed", HF)
        }
        WF = !1
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);