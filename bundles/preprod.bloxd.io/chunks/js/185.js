export const id = 185;
export const ids = [185];
export const modules = {
  36572: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => uV,
      e: () => vV,
      g: () => BV,
      h: () => DV
    });
    var tV = PV(70),
      pV = PV(396),
      fV = PV(3727),
      IV = PV(1736),
      SV = PV(1596),
      gV = PV(1338),
      jV = PV(24),
      ZV = PV(2337),
      cV = PV(5478),
      bV = PV(36581),
      kV = PV(36613);
    const LV = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function TV(VV, XV) {
      const PV = 0 === VV.kills ? null : XV(1 === VV.kills && VV.finalKill ? "postMatch:potgFinalKill" : LV[Math.min(VV.kills, LV.length - 1)]);
      if (0 === VV.beds) return null !== PV && void 0 !== PV ? PV : "";
      if (null === PV) return 1 === VV.beds ? XV("postMatch:potgBedBreak") : XV("postMatch:potgBedBreaks", {
        count: String(VV.beds)
      });
      const tV = 1 === VV.beds ? XV("postMatch:potgBedBreakJoined") : XV("postMatch:potgBedBreaks", {
        count: String(VV.beds)
      });
      return XV("postMatch:potgKillsAndBeds", {
        kills: PV,
        beds: tV
      })
    }
    var wV = PV(36620),
      nV = PV(1728),
      eV = PV(36623),
      sV = PV(3860),
      YV = PV(5504),
      UV = PV(32);
    const CV = "--below-hud",
      lV = `.InGameUi .${eV.h}`,
      EV = [`${lV} .UiRequests`, `${lV} .${YV.c}`, ".InGameUi .ChatInputWrapper"],
      OV = [".InGameUi .Chat"],
      FV = "data-hidden-under-hud";

    function KV(VV, XV) {
      (0, tV.useLayoutEffect)((() => {
        const PV = VV.current;
        if (!XV || null === PV) return;
        const tV = new ResizeObserver((() => {
          IV()
        }));
        let pV = [];

        function fV(VV) {
          return VV.map((VV => document.querySelector(VV))).filter((VV => null !== VV))
        }

        function IV() {
          var VV;
          const XV = function() {
              const VV = fV(EV),
                XV = [...VV, ...fV(OV)];
              for (const PV of XV) pV.includes(PV) || tV.observe(PV);
              for (const PV of pV) XV.includes(PV) || tV.unobserve(PV);
              return pV = XV, VV
            }(),
            IV = PV.offsetParent;
          if (PV.style.removeProperty(CV), PV.removeAttribute(FV), null === IV) return;
          const SV = PV.getBoundingClientRect(),
            gV = IV.getBoundingClientRect(),
            jV = function(VV, XV, PV) {
              const tV = XV.filter((XV => XV.height > 0 && XV.left < VV.right && XV.right > VV.left));
              let pV = VV.top,
                fV = !1;
              for (let IV = 0; IV <= tV.length; IV++) {
                const XV = pV + VV.height,
                  PV = tV.filter((VV => VV.top < XV && VV.bottom + eV.b > pV));
                if (0 === PV.length) break;
                pV = Math.max(...PV.map((VV => VV.bottom + eV.b))), fV = !0
              }
              return fV ? Math.ceil(pV - PV.top) : null
            }(SV, XV.map((VV => VV.getBoundingClientRect())), gV);
          if (null === jV) return;
          PV.style.setProperty(CV, `${jV}px`);
          const ZV = null === (VV = document.querySelector(".InGameUi .JoystickBase")) || void 0 === VV ? void 0 : VV.getBoundingClientRect(),
            cV = gV.top + jV;
          (void 0 !== ZV && ZV.height > 0 && ZV.left < SV.right && ZV.right > SV.left && ZV.top < cV + SV.height && ZV.bottom > cV || jV + SV.height > .5 * gV.height + eV.b) && PV.setAttribute(FV, "")
        }
        tV.observe(PV);
        const SV = document.querySelector(lV);
        null !== SV && tV.observe(SV), IV();
        const gV = setInterval(IV, 1e3);
        window.addEventListener("resize", IV);
        const jV = (0, UV.n)(sV.g, IV);
        return () => {
          tV.disconnect(), clearInterval(gV), window.removeEventListener("resize", IV), jV(), PV.style.removeProperty(CV), PV.removeAttribute(FV)
        }
      }), [VV, XV])
    }
    PV(2354);
    var rV = PV(1452);
    let WV = null;
    const dV = new Set;

    function aV(VV) {
      WV = VV;
      for (const XV of dV) XV()
    }

    function iV() {
      const VV = DV(),
        XV = function() {
          const [VV, XV] = (0, tV.useState)(WV);
          return (0, tV.useEffect)((() => {
            const VV = () => {
              XV(WV)
            };
            return dV.add(VV), VV(), () => {
              dV.delete(VV)
            }
          }), []), VV
        }(),
        PV = (0, wV.g)(),
        pV = (0, cV.k)(),
        fV = null !== (0, ZV.h)("replay"),
        {
          isUiHidden: IV
        } = (0, jV.k)(["isUiHidden"]);
      return null === VV || XV === VV.key || PV || pV || fV || IV ? null : VV
    }

    function zV() {
      const {
        isTouchScreen: VV,
        openEverythingMenuName: XV
      } = (0, jV.k)(["isTouchScreen", "openEverythingMenuName"]);
      return !VV && null !== XV && XV !== pV.m.SHOP
    }
    const uV = (0, tV.memo)((function() {
      const VV = iV(),
        XV = zV(),
        PV = null !== VV && !XV,
        pV = (0, tV.useRef)(null);
      return KV(pV, PV), PV ? (0, rV.jsx)("div", {
        ref: pV,
        className: "MatchReplayCardStandalone",
        children: (0, rV.jsx)(BV, {
          offer: VV,
          escHint: !0,
          close: () => {
            aV(VV.key)
          }
        })
      }) : null
    }));

    function vV() {
      const VV = iV(),
        XV = zV(),
        {
          crosshairGameView: PV
        } = (0, jV.k)(["crosshairGameView"]);
      return null === VV || !XV || PV ? null : (0, rV.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, rV.jsx)(BV, {
          offer: VV,
          close: () => {
            aV(VV.key)
          }
        })
      })
    }

    function DV() {
      const VV = (0, fV.k)("matchReplay");
      return null !== VV && (0, bV.d)(VV.key) ? null : VV
    }

    function BV(VV) {
      let {
        offer: XV,
        close: PV,
        escHint: tV = !1
      } = VV;
      const {
        t: pV
      } = (0, gV.F)(), fV = (0, nV.j)("pointerLockUpdate", Boolean(document.pointerLockElement)), {
        isTouchScreen: ZV
      } = (0, jV.k)(["isTouchScreen"]);
      return (0, rV.jsxs)("div", {
        className: "MatchReplayCard",
        children: [null !== XV.play && (0, rV.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, rV.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: pV("postMatch:playOfTheGame", {
              name: XV.play.name
            })
          }), (0, rV.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: TV(XV.play, pV)
          })]
        }), (0, rV.jsxs)(IV.e, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            (0, bV.i)(XV.key).catch(kV.g)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [tV && fV && !ZV && (0, rV.jsx)("div", {
            className: "KeyboardButtonRepresentation MatchReplayCardKey",
            children: "Esc"
          }), (0, rV.jsx)(SV.e, {
            name: "play"
          }), " ", null !== XV.play ? pV("postMatch:watch") : pV("postMatch:watchMatch")]
        }), void 0 !== PV && (0, rV.jsx)(IV.g, {
          className: "MatchReplayCardClose",
          onClick: PV,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  36620: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => LV,
      d: () => TV,
      g: () => gV,
      i: () => ZV,
      m: () => kV
    });
    var tV = PV(70),
      pV = PV(1462),
      fV = PV(24);
    let IV = !1;
    const SV = new pV.e;

    function gV() {
      const [VV, XV] = (0, tV.useState)(IV);
      return (0, tV.useEffect)((() => (XV(IV), SV.add(XV))), []), VV
    }
    const jV = 800;

    function ZV(VV) {
      return function(VV) {
        const [XV, PV] = (0, tV.useState)((() => performance.now() >= VV));
        return (0, tV.useEffect)((() => {
          const XV = VV - performance.now();
          if (XV <= 0) return void PV(!0);
          const tV = window.setTimeout((() => {
            PV(!0)
          }), XV);
          return () => {
            window.clearTimeout(tV)
          }
        }), [VV]), XV
      }(VV + jV)
    }
    let cV = 0,
      bV = 0;

    function kV(VV) {
      (0, tV.useEffect)((() => {
        if (VV) return wV(cV + 1, bV), () => {
          wV(cV - 1, bV)
        }
      }), [VV])
    }

    function LV(VV) {
      (0, tV.useEffect)((() => {
        if (VV) return fV.b.set({
          isChatFoldedByPostMatch: !0
        }), () => {
          fV.b.set({
            isChatFoldedByPostMatch: !1
          })
        }
      }), [VV])
    }

    function TV(VV) {
      (0, tV.useEffect)((() => {
        if (VV) return wV(cV, bV + 1), () => {
          wV(cV, bV - 1)
        }
      }), [VV])
    }

    function wV(VV, XV) {
      cV = VV, bV = XV, fV.b.set({
        isUiHiddenByPostMatch: VV > 0
      });
      const PV = VV + XV > 0;
      PV !== IV && (IV = PV, SV.forEach((VV => {
        VV(PV)
      })))
    }
  },
  36599: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => fV
    });
    var tV = PV(2298),
      pV = PV(1634);
    async function fV() {
      if (null === tV.gameBridge.latest("connectedGame").websocketUrl) return !0;
      return !0 === await pV.NotificationProvider.showPromptPopup({
        title: "Leave current game and play recording?",
        confirmText: "Yes",
        cancelText: "No"
      }).getResult()
    }
  },
  36613: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => fV,
      g: () => SV,
      h: () => IV
    });
    var tV = PV(1634),
      pV = PV(10712);
    const fV = "Failed to load recording";

    function IV(VV, XV, PV) {
      var fV;
      console.error(XV), tV.NotificationProvider.showAlertPopup({
        title: VV,
        subtitle: null !== (fV = (0, pV.o)(XV)) && void 0 !== fV ? fV : PV,
        confirmText: "OK"
      })
    }

    function SV(VV) {
      IV(fV, VV, pV.e.cantOpen.text)
    }
  },
  36586: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => bV,
      h: () => cV,
      k: () => kV
    });
    var tV = PV(70),
      pV = PV(2298),
      fV = PV(36592),
      IV = PV(411);
    const SV = "Someone";
    class gV {
      constructor(VV, XV) {
        this.found = VV, this.scope = XV, this.me = void 0, this.myTeam = void 0, this.subject = void 0, this.me = VV.me, this.myTeam = null === VV.me ? void 0 : VV.teams.get(VV.me), this.subject = VV.ownRecording || "me" === XV ? VV.me : null
      }
      shows(VV) {
        const {
          me: XV,
          myTeam: PV
        } = this, tV = "me" === this.scope;
        switch (VV.kind) {
          case "kill":
            return !tV || VV.killer === XV || VV.victim === XV;
          case "death":
            return !tV || VV.victim === XV;
          case "bed":
            return !tV || VV.breaker === XV || VV.team === PV;
          case "feed":
            return !tV || VV.actor === XV || VV.targetId === XV;
          case "armour":
            return !tV && !this.found.ownRecording || VV.player === XV;
          case "upgrade":
            return !tV && !this.found.ownRecording || VV.team === PV
        }
      }
      marker(VV) {
        const {
          subject: XV
        } = this, PV = null === XV ? void 0 : this.myTeam;
        switch (VV.kind) {
          case "kill": {
            const PV = VV.streak > 0 ? ` \xb7 ${VV.streak} kill streak` : "",
              tV = `${VV.finalKill?"Final kill: ":""}${this.name(VV.killer)} eliminated ${this.name(VV.victim,"you")}${PV}`;
            if (VV.victim === XV) return {
              rc: VV.rc,
              icon: "skull",
              tone: "bad",
              label: tV
            };
            const pV = VV.finalKill ? "star" : VV.streak > 0 ? "fire" : "swords";
            return {
              rc: VV.rc,
              icon: pV,
              tone: VV.killer === XV ? "good" : "neutral",
              label: tV
            }
          }
          case "death":
            return {
              rc: VV.rc, icon: "skull", tone: VV.victim === XV ? "bad" : "neutral", label: `${this.name(VV.victim)} died`
            };
          case "bed": {
            var tV;
            const pV = null === VV.breaker ? null !== (tV = VV.breakerName) && void 0 !== tV ? tV : "Something" : this.name(VV.breaker),
              fV = VV.team === this.myTeam && this.found.ownRecording ? "your bed" : `the ${(0,IV.Q)(VV.team)} bed`,
              SV = VV.team === PV ? "bad" : VV.breaker === XV && null !== XV ? "good" : "neutral";
            return {
              rc: VV.rc,
              icon: "hammer",
              tone: SV,
              label: `${pV} broke ${fV}`
            }
          }
          case "feed": {
            const XV = null === VV.targetId ? VV.targetName : this.name(VV.targetId, "you"),
              PV = null === XV ? "" : ` \u2192 ${XV}`,
              tV = "" === VV.withItem ? "" : ` (${VV.withItem})`;
            return {
              rc: VV.rc,
              icon: "flag",
              tone: "neutral",
              label: `${this.name(VV.actor)}${PV}${tV}`
            }
          }
          case "armour":
            return {
              rc: VV.rc, icon: "shield", tone: VV.player === XV ? "good" : "neutral", label: `${this.name(VV.player)} got ${VV.material} armour`
            };
          case "upgrade": {
            const XV = VV.team === this.myTeam && this.found.ownRecording ? "Your team" : `${(0,IV.Q)(VV.team)} team`;
            return {
              rc: VV.rc,
              icon: "angles-up",
              tone: VV.team === PV ? "good" : "neutral",
              label: `${XV} upgraded armour to ${VV.tier}`
            }
          }
        }
      }
      name(VV) {
        let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "You";
        return VV === this.me && this.found.ownRecording ? XV : this.found.names.get(VV) || SV
      }
    }
    var jV = PV(1462);
    const ZV = new class {
      constructor(VV, XV, PV) {
        this.scan = VV, this.replayId = XV, this.playbackMark = PV, this.listeners = new jV.e, this.shown = null, this.opens = 0, this.opening = new Set, this.shownOpen = 0, this.settled = null, this.scanning = new Map, this.crop = null
      }
      async open(VV, XV) {
        var PV, tV;
        const pV = ++this.opens;
        this.opening.add(pV), this.crop = null;
        const fV = this.startScan(VV, pV);
        try {
          await XV()
        } catch (jV) {
          var IV;
          throw this.opening.delete(pV), null === (IV = this.scanning.get(pV)) || void 0 === IV || IV.abort(), this.showSettled(), jV
        }
        this.opening.delete(pV);
        const SV = this.replayId(),
          gV = this.playbackMark();
        null !== SV && pV > (null !== (PV = null === (tV = this.settled) || void 0 === tV ? void 0 : tV.open) && void 0 !== PV ? PV : this.shownOpen) && (this.settled = {
          open: pV,
          replayId: SV,
          scan: fV,
          openedMark: gV
        }), this.showSettled()
      }
      noteCrop(VV, XV, PV) {
        var tV;
        const pV = (null === (tV = this.shown) || void 0 === tV ? void 0 : tV.replayId) === VV ? this.shown : null;
        this.crop = pV && {
          fromId: VV,
          scan: pV.scan,
          crops: [...pV.crops, {
            start: XV,
            end: PV
          }]
        }, this.noteReplayId(this.replayId())
      }
      noteReplayId(VV) {
        const {
          crop: XV
        } = this;
        null !== XV && null !== VV && VV !== XV.fromId && (this.crop = null, this.show(VV, XV.scan, XV.crops, null))
      }
      momentsFor(VV) {
        return null !== this.shown && this.shown.replayId === VV ? this.shown.moments : null
      }
      scopeFor(VV) {
        return null !== this.shown && this.shown.replayId === VV ? this.shown.scan.scope : null
      }
      openedMarkFor(VV) {
        return null !== this.shown && this.shown.replayId === VV ? this.shown.openedMark : null
      }
      chooseScope(VV, XV) {
        var PV;
        (null === (PV = this.shown) || void 0 === PV ? void 0 : PV.replayId) === VV && (this.shown.scan.scope = XV, this.changed())
      }
      subscribe(VV) {
        return this.listeners.add(VV)
      }
      startScan(VV, XV) {
        const PV = {
            found: null,
            scope: null
          },
          tV = new AbortController;
        return this.scanning.set(XV, tV), this.scan(VV, tV.signal).then((VV => {
          var XV;
          PV.found = VV, (null === (XV = this.shown) || void 0 === XV ? void 0 : XV.scan) === PV && this.show(this.shown.replayId, PV, this.shown.crops, this.shown.openedMark)
        }), (VV => {
          console.error(VV)
        })).finally((() => {
          this.scanning.delete(XV)
        })), PV
      }
      showSettled() {
        const {
          settled: VV
        } = this;
        if (null !== VV && ![...this.opening].some((XV => XV > VV.open)) && (this.settled = null, this.replayId() === VV.replayId)) {
          for (const [XV, PV] of this.scanning) XV < VV.open && PV.abort();
          this.shownOpen = VV.open, this.show(VV.replayId, VV.scan, [], VV.openedMark)
        }
      }
      show(VV, XV, PV, tV) {
        const pV = XV.found && PV.reduce(((VV, XV) => function(VV, XV, PV) {
          const tV = VV.moments.filter((VV => VV.rc >= XV && VV.rc <= PV)).map((VV => ({
            ...VV,
            rc: VV.rc - XV
          })));
          return {
            ...VV,
            moments: tV
          }
        }(VV, XV.start, XV.end)), XV.found);
        this.shown = {
          replayId: VV,
          scan: XV,
          crops: PV,
          moments: pV,
          openedMark: tV
        }, this.changed()
      }
      changed() {
        this.listeners.forEach((VV => {
          VV()
        }))
      }
    }((async function(VV, XV) {
      var tV;
      if (VV.byteLength > (null !== (tV = (0, fV.b)().maxBytes) && void 0 !== tV ? tV : 1 / 0)) return null;
      const pV = VV.slice(),
        IV = await PV.e(252).then((() => PV(44285)));
      if (XV.aborted) return null;
      const SV = new IV.default;
      return new Promise(((VV, PV) => {
        XV.addEventListener("abort", (() => {
          SV.terminate(), VV(null)
        })), SV.onmessage = XV => {
          SV.terminate(), VV(XV.data)
        }, SV.onerror = VV => {
          SV.terminate(), PV(new Error(`Reading the replay's moments failed: ${VV.message}`))
        }, SV.postMessage(pV, [pV.buffer])
      }))
    }), (() => {
      var VV, XV;
      return null !== (VV = null === (XV = pV.gameBridge.latest("replay")) || void 0 === XV ? void 0 : XV.id) && void 0 !== VV ? VV : null
    }), (() => {
      var VV, XV;
      return null !== (VV = null === (XV = pV.gameBridge.latest("replayEdits")) || void 0 === XV ? void 0 : XV.playbackMark) && void 0 !== VV ? VV : null
    }));

    function cV(VV, XV) {
      return ZV.open(VV, (() => (0, fV.b)().open(VV, XV)))
    }

    function bV(VV, XV, PV) {
      ZV.noteCrop(VV, XV, PV)
    }

    function kV(VV) {
      const [, XV] = (0, tV.useReducer)((VV => VV + 1), 0);
      (0, tV.useEffect)((() => (XV(), ZV.subscribe(XV))), []), (0, tV.useEffect)((() => {
        ZV.noteReplayId(VV)
      }), [VV]);
      const PV = ZV.momentsFor(VV),
        pV = ZV.openedMarkFor(VV),
        fV = ZV.scopeFor(VV),
        IV = null === PV || null === PV.me ? "all" : null !== fV && void 0 !== fV ? fV : PV.ownRecording ? "me" : "all",
        jV = (0, tV.useMemo)((() => null === PV ? [] : function(VV, XV) {
          const PV = new gV(VV, null === VV.me ? "all" : XV);
          return VV.moments.filter((VV => PV.shows(VV))).map((VV => PV.marker(VV)))
        }(PV, IV)), [PV, IV]),
        cV = (0, tV.useCallback)((XV => {
          null !== VV && ZV.chooseScope(VV, XV)
        }), [VV]);
      return (0, tV.useMemo)((() => {
        if (null === PV || 0 === PV.moments.length) return null;
        const VV = null === PV.me ? null : PV.ownRecording ? "Me" : PV.names.get(PV.me) || SV,
          XV = PV.ownRecording ? null : pV;
        return {
          markers: jV,
          followed: VV,
          scope: IV,
          onScopeChange: cV,
          gameMark: XV
        }
      }), [PV, jV, cV, pV, IV])
    }
  },
  36581: (VV, XV, PV) => {
    PV.d(XV, {
      d: () => LV,
      g: () => TV,
      i: () => wV
    });
    var tV = PV(2298),
      pV = PV(2323),
      fV = PV(10705),
      IV = PV(10712),
      SV = PV(5478),
      gV = PV(36586),
      jV = PV(36599),
      ZV = PV(36604),
      cV = PV(1949);
    let bV = !1;
    const kV = new Set;

    function LV(VV) {
      return kV.has(VV)
    }
    async function TV(VV) {
      await sV(await (0, fV.b)(VV))
    }
    async function wV(VV) {
      if (!bV && nV(VV)) {
        bV = !0;
        try {
          if (!await (0, jV.d)() || !nV(VV)) return;
          const PV = await (0, fV.b)(VV).catch((XV => {
            var PV;
            XV instanceof Error && XV.message === IV.e.matchNotKept.text && (kV.add(VV), (null === (PV = pV.c.values.matchReplay) || void 0 === PV ? void 0 : PV.key) === VV && pV.c.apply({
              matchReplay: null
            }));
            throw XV
          }));
          if (!nV(VV)) return;
          (0, cV.d)();
          const {
            pathname: tV,
            search: SV
          } = window.location;
          tV.startsWith("/play/") && (0, ZV.g)(tV + SV);
          try {
            await sV(PV)
          } catch (XV) {
            throw eV() && (0, ZV.g)("/"), XV
          }
        } finally {
          bV = !1
        }
      }
    }

    function nV(VV) {
      var XV;
      return (null === (XV = pV.c.values.matchReplay) || void 0 === XV ? void 0 : XV.key) === VV && eV() && !(0, SV.e)()
    }

    function eV() {
      const {
        websocketUrl: VV,
        replay: XV
      } = tV.gameBridge.latest("connectedGame");
      return null !== VV && !XV
    }
    async function sV(VV) {
      (0, SV.h)(!0), await (0, gV.h)(VV.bytes, VV.source), tV.gameBridge.send("setReplayPlaying", !0)
    }
  },
  36429: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => fV
    });
    var tV = PV(5852),
      pV = PV(5858);

    function fV(VV) {
      let {
        children: XV,
        showing: PV,
        globallyUniqueKey: fV,
        alwaysMountChildren: IV = !1,
        doGameplayStartStopOnShow: SV = !0,
        keepsMovement: gV = !1
      } = VV;
      return (0, pV.b)(!0, PV, fV, gV), (0, tV.c)(SV, PV), PV || IV ? XV : null
    }
  },
  36623: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => SV,
      f: () => gV,
      h: () => jV,
      k: () => ZV,
      n: () => LV
    });
    var tV = PV(70),
      pV = PV(4906),
      fV = PV(3860),
      IV = PV(32);
    const SV = 8,
      gV = "InGameHeaderContainer",
      jV = "TopRightElements";

    function ZV(VV) {
      const [XV] = (0, pV.b)(), [PV, fV] = (0, tV.useState)(!1);
      return (0, tV.useLayoutEffect)((() => {
        if (!VV) return;
        const XV = document.querySelector(`.${gV}`),
          PV = document.querySelector(`.${jV}`),
          tV = () => {
            const tV = VV.getBoundingClientRect(),
              pV = XV ? XV.getBoundingClientRect().right : 0,
              IV = PV ? PV.getBoundingClientRect().left : window.innerWidth,
              gV = tV.left < pV + SV,
              jV = tV.right > IV - SV;
            fV(gV || jV)
          };
        tV();
        const pV = new ResizeObserver(tV);
        return pV.observe(VV), XV && pV.observe(XV), PV && pV.observe(PV), () => {
          pV.disconnect()
        }
      }), [VV, XV]), PV
    }
    const cV = `.InGameUi .${gV}`,
      bV = [cV, ".InGameUi .TopRightIcons", ".InGameUi .TopRightElementsRight"],
      kV = 1e3;

    function LV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VV,
        PV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      const [pV, gV] = (0, tV.useState)(null);
      return (0, tV.useLayoutEffect)((() => {
        if (!VV) return;
        const tV = new ResizeObserver((() => {
          jV()
        }));
        tV.observe(VV), XV && XV !== VV && tV.observe(XV);
        let pV = [];

        function jV() {
          var fV, IV, jV;
          const ZV = VV.getBoundingClientRect(),
            kV = function() {
              const VV = bV.map((VV => document.querySelector(VV))).filter((VV => null !== VV));
              for (const XV of VV) pV.includes(XV) || tV.observe(XV);
              for (const XV of pV) VV.includes(XV) || tV.unobserve(XV);
              return pV = VV, VV
            }(),
            LV = kV.filter((VV => {
              const XV = VV.getBoundingClientRect();
              return XV.width > 0 && XV.height > 0 && ZV.left < XV.right + SV && ZV.right > XV.left - SV
            }));
          if (0 === LV.length && !PV) return void gV(null);
          const TV = kV.find((VV => VV.matches(cV))),
            wV = Math.max(null !== (fV = null === TV || void 0 === TV ? void 0 : TV.getBoundingClientRect().bottom) && void 0 !== fV ? fV : 0, ...LV.map((VV => VV.getBoundingClientRect().bottom))),
            nV = null !== (IV = null === XV || void 0 === XV || null === (jV = XV.offsetParent) || void 0 === jV ? void 0 : jV.getBoundingClientRect().top) && void 0 !== IV ? IV : 0;
          gV(Math.ceil(wV + SV / 2) - Math.round(nV))
        }
        const ZV = setInterval(jV, kV);
        jV(), window.addEventListener("resize", jV);
        const LV = (0, IV.n)(fV.g, jV);
        return () => {
          tV.disconnect(), clearInterval(ZV), window.removeEventListener("resize", jV), LV()
        }
      }), [VV, XV, PV]), pV
    }
  },
  10705: (VV, XV, PV) => {
    PV.d(XV, {
      b: () => TV,
      d: () => LV,
      e: () => kV,
      i: () => bV
    });
    const tV = {
      reason: "matchNotKept"
    };
    const pV = "replays/m/",
      fV = "A-Za-z0-9_",
      IV = new RegExp(`^${pV.replace(/\//g,"\\/")}\\d{8}\\/[${fV}]{1,64}\\/[A-Za-z0-9_-]{22}\\.bloxdreplay$`);
    var SV = PV(185),
      gV = PV(1786),
      jV = PV(121),
      ZV = PV(1272),
      cV = PV(10712);

    function bV() {
      const VV = jV.currentUrl.getSearchParam(jV.MATCH_REPLAY_PARAM);
      return null === VV ? null : (jV.currentUrl.removeSearchParam(jV.MATCH_REPLAY_PARAM), function(VV) {
        return "string" === typeof VV && IV.test(VV)
      }(VV) ? VV : null)
    }

    function kV() {
      return jV.currentUrl.getSearchParam(jV.MATCH_REPLAY_PARAM)
    }

    function LV(VV) {
      let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kV();
      if (null === XV) return VV;
      const PV = new URL(VV, window.location.origin);
      return PV.searchParams.set(jV.MATCH_REPLAY_PARAM, XV), PV.pathname + PV.search + PV.hash
    }
    async function TV(VV) {
      (0, cV.m)(cV.e.matchDownloading);
      try {
        return {
          bytes: await gV.e.getMatchReplay(await ZV.userContextManager.getCurrentUserContext(), VV),
          source: {
            fileName: VV.slice(VV.lastIndexOf("/") + 1)
          }
        }
      } catch (PV) {
        const VV = PV instanceof SV.e && 435 === PV.httpCode && ("object" === typeof(XV = PV.responseBody) && null !== XV && XV.reason === tV.reason) ? cV.e.matchNotKept : cV.e.matchDownloadFailed;
        throw new Error(VV.text, {
          cause: PV
        })
      } finally {
        (0, cV.i)(cV.e.matchDownloading)
      }
      var XV
    }
  },
  36604: (VV, XV, PV) => {
    PV.d(XV, {
      c: () => SV,
      f: () => fV,
      g: () => pV
    });
    let tV = "/";

    function pV(VV) {
      tV = VV
    }

    function fV() {
      return tV
    }
    let IV = !1;
    async function SV(VV, XV) {
      if (!IV) {
        IV = !0;
        try {
          const [{
            reloadBloxd: tV
          }, {
            NotificationProvider: pV
          }] = await Promise.all([Promise.resolve().then((() => PV(2068))), Promise.resolve().then((() => PV(1634)))]);
          if (!VV || !0 === await pV.showPromptPopup({
              title: "Unsaved changes",
              subtitle: "Exit and lose your unsaved changes?",
              confirmText: "Exit",
              destructive: !0,
              cancelText: "Cancel",
              unlockPointerKey: "replayExitUnsavedChanges"
            }).getResult()) return void tV(XV)
        } catch (tV) {
          console.error("Leaving the replay failed", tV)
        }
        IV = !1
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);