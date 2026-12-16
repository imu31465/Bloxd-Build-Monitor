export const id = 369;
export const ids = [369];
export const modules = {
  56135: (II, JI, iI) => {
    iI.r(JI), iI.d(JI, {
      default: () => mp
    });
    var pI = iI(56138),
      rI = iI(56184),
      mI = iI(56192),
      EI = iI(66),
      gI = iI(88),
      wI = iI(56206),
      MI = iI(56212),
      uI = iI(7820),
      xI = iI(56218),
      kI = iI(2640),
      eI = iI(56224),
      PI = iI(56242),
      DI = iI.n(PI),
      LI = iI(56197),
      XI = iI(56204),
      HI = iI(2021),
      qI = iI(42622),
      hI = iI(813),
      ZI = iI(4373),
      KI = iI(41729),
      yI = iI(2002),
      cI = iI(784),
      nI = iI(1604),
      CI = iI(56297),
      FI = iI(56141),
      NI = iI(56148),
      AI = iI(2679),
      VI = iI(3519),
      bI = iI(19),
      WI = iI(1488),
      GI = iI(42706);
    const jI = 1e4,
      oI = 250,
      fI = 250;
    var sI = iI(56160);
    const tI = 50,
      SI = 100;
    const TI = 2e3,
      dI = FI.x.define(),
      aI = FI.x.define(),
      OI = FI.x.define();
    class YI extends NI.q {
      constructor(II, JI, iI) {
        super(), this.colour = II, this.playerName = JI, this.showName = iI
      }
      toDOM() {
        const II = document.createElement("span");
        II.className = "cm-remote-cursor-wrapper", II.style.borderLeftColor = this.colour;
        const JI = document.createElement("span");
        if (JI.className = "cm-remote-cursor", JI.style.borderLeftColor = this.colour, II.appendChild(JI), this.showName) {
          const JI = document.createElement("span");
          JI.className = "cm-remote-cursor-name", JI.style.backgroundColor = this.colour, JI.textContent = this.playerName, II.appendChild(JI)
        }
        return II
      }
      eq(II) {
        return this.colour === II.colour && this.playerName === II.playerName && this.showName === II.showName
      }
      get estimatedHeight() {
        return -1
      }
      ignoreEvent() {
        return !0
      }
    }

    function RI(II, JI) {
      const iI = [],
        pI = [];
      for (const [, EI] of II) {
        const II = JI - EI.lastMoved < TI;
        if (iI.push({
            pos: EI.head,
            decoration: NI.e.widget({
              widget: new YI(EI.colour, EI.playerName, II),
              side: 1
            })
          }), EI.anchor !== EI.head) {
          const II = Math.min(EI.anchor, EI.head),
            JI = Math.max(EI.anchor, EI.head);
          pI.push({
            from: II,
            to: JI,
            decoration: NI.e.mark({
              class: "cm-remote-selection",
              attributes: {
                style: `background-color: ${EI.colour}33`
              }
            })
          })
        }
      }
      const rI = new FI.u,
        mI = [];
      for (const EI of iI) mI.push({
        bias: 1,
        deco: EI.decoration,
        from: EI.pos,
        to: EI.pos
      });
      for (const EI of pI) mI.push({
        bias: 0,
        deco: EI.decoration,
        from: EI.from,
        to: EI.to
      });
      mI.sort(((II, JI) => II.from - JI.from || II.deco.startSide - JI.deco.startSide || II.bias - JI.bias));
      for (const EI of mI) rI.add(EI.from, EI.to, EI.deco);
      return rI.finish()
    }
    const QI = FI.z.define({
      create: () => ({
        cursors: new Map,
        lr: NI.e.none
      }),
      update(II, JI) {
        let iI = II.cursors,
          pI = !1;
        if (JI.docChanged) {
          const II = new Map;
          for (const [pI, rI] of iI) II.set(pI, {
            ...rI,
            anchor: JI.changes.mapPos(rI.anchor, 1),
            head: JI.changes.mapPos(rI.head, 1)
          });
          iI = II, pI = !0
        }
        for (const rI of JI.effects)
          if (rI.is(dI)) {
            if (!Number.isInteger(rI.value.anchor) || !Number.isInteger(rI.value.head)) {
              console.warn(`Code Editor: ignored player ${rI.value.playerId}'s cursor at ${rI.value.anchor}-${rI.value.head}`);
              continue
            }
            const mI = JI.state.doc.length,
              EI = {
                ...rI.value,
                anchor: Math.min(rI.value.anchor, mI),
                head: Math.min(rI.value.head, mI)
              };
            iI === II.cursors && (iI = new Map(iI)), iI.set(EI.playerId, EI), pI = !0
          } else rI.is(aI) ? iI.has(rI.value) && (iI === II.cursors && (iI = new Map(iI)), iI.delete(rI.value), pI = !0) : rI.is(OI) && (pI = !0);
        return pI ? {
          cursors: iI,
          lr: RI(iI, Date.now())
        } : II
      },
      provide: II => NI.k.lr.from(II, (II => II.lr))
    });
    const UI = FI.x.define(),
      lI = NI.e.mark({
        class: "CodeInsertFlash"
      }),
      vI = FI.z.define({
        create: () => NI.e.none,
        update(II, JI) {
          let iI = II.map(JI.changes);
          for (const pI of JI.effects) pI.is(UI) && (iI = pI.value ? NI.e.set(lI.range(pI.value.from, pI.value.to)) : NI.e.none);
          return iI
        },
        provide: II => NI.k.lr.from(II)
      }),
      zI = FI.z.define({
        create: () => !1,
        update: (II, JI) => II || void 0 !== JI.annotation(FI.D.userEvent) && !JI.annotation(FI.D.remote)
      }),
      BI = [vI, zI];

    function IJ(II) {
      return II.field(zI)
    }
    const JJ = FI.x.define(),
      iJ = ["CodeLineFlash", "CodeLineFlashAgain"].map((II => NI.e.line({
        class: "CodeLineFlash",
        attributes: {
          style: `animation: ${II} 1500ms ease-out`
        }
      }))),
      pJ = [FI.z.define({
        create: () => NI.e.none,
        update(II, JI) {
          let iI = II.map(JI.changes);
          for (const pI of JI.effects)
            if (pI.is(JJ)) {
              const II = iJ[iI.iter().value === iJ[0] ? 1 : 0];
              iI = null === pI.value ? NI.e.none : NI.e.set(II.range(pI.value))
            } return iI
        },
        provide: II => NI.k.lr.from(II)
      }), NI.o.fromClass(class {
        constructor(II) {
          this.view = II, this.timer = void 0
        }
        update(II) {
          II.transactions.some((II => II.effects.some((II => II.is(JJ) && null !== II.value)))) && (window.clearTimeout(this.timer), this.timer = window.setTimeout((() => {
            this.view.dispatch({
              effects: JJ.of(null)
            })
          }), 1500))
        }
        destroy() {
          window.clearTimeout(this.timer)
        }
      })],
      rJ = 3e4;

    function mJ(II, JI) {
      const iI = (0, EI.useRef)(null);
      (0, EI.useEffect)((() => {
        var II;
        (null === (II = iI.current) || void 0 === II ? void 0 : II.path) !== JI && (iI.current = null)
      }), [JI]);
      const pI = II => {
        var pI;
        const rI = iI.current;
        if (null === II || void 0 === II || !II.dom.isConnected || !rI || rI.path !== JI) return;
        iI.current = null;
        const {
          Px: EI
        } = rI;
        if (EI && null !== EI.text && performance.now() - EI.at < rJ) {
          const JI = function(II, JI) {
            if (II === JI) return null;
            const iI = Math.min(II.length, JI.length);
            let pI = 0;
            for (; pI < iI && II[pI] === JI[pI];) pI++;
            let rI = 0;
            for (; rI < iI - pI && II[II.length - 1 - rI] === JI[JI.length - 1 - rI];) rI++;
            return {
              from: pI,
              to: II.length - rI,
              insert: JI.slice(pI, JI.length - rI)
            }
          }(II.state.doc.toString(), EI.text);
          null !== JI && II.dispatch({
            changes: JI,
            userEvent: EI.placed ? "input" : void 0
          })
        }
        const {
          doc: gI
        } = II.state, wI = gI.line(Math.min(Math.max(rI.line, 1), gI.lines)), MI = wI.from + Math.min(null !== (pI = rI.column) && void 0 !== pI ? pI : 0, wI.length), uI = [mI.c.scrollIntoView(MI, {
          y: "center"
        }), ...EI ? [] : [JJ.of(wI.from)]];
        II.dispatch({
          selection: {
            anchor: MI
          },
          effects: uI,
          userEvent: null !== EI && void 0 !== EI && EI.placed ? "select" : void 0
        }), !1 !== (null === EI || void 0 === EI ? void 0 : EI.focused) && II.focus()
      };
      return (0, yI.d)("CodeEditorGoToLine", (JI => {
        iI.current = JI, pI(II.current)
      })), (0, yI.d)("CodeEditorKeepEdits", (() => {
        const pI = II.current;
        if (null === pI || !pI.dom.isConnected || null === JI) return;
        const {
          doc: rI,
          selection: mI
        } = pI.state, {
          head: EI
        } = mI.main, gI = rI.lineAt(EI), wI = {
          text: (0, CI.l)(pI.state).length > 0 ? rI.toString() : null,
          at: performance.now(),
          focused: pI.hasFocus,
          placed: IJ(pI.state)
        };
        iI.current = {
          path: JI,
          line: gI.number,
          column: EI - gI.from,
          Px: wI
        }
      })), II => {
        var rI;
        const mI = iI.current;
        !1 === (null === mI || void 0 === mI || null === (rI = mI.Px) || void 0 === rI ? void 0 : rI.focused) && mI.path === JI || II.focus(), pI(II)
      }
    }
    var EJ = iI(5483),
      gJ = iI(1566);

    function wJ(II, JI) {
      const {
        t: iI
      } = (0, gJ.D)();
      (0, yI.d)("CodeEditorInsertText", (pI => {
        let {
          text: rI,
          focus: mI
        } = pI;
        const EI = II.current,
          gI = null !== EI && void 0 !== EI && EI.dom.isConnected ? function(II, JI) {
            if (!IJ(II)) return null;
            const {
              from: iI,
              to: pI
            } = II.selection.main, rI = iI + JI.length;
            return {
              changes: {
                from: iI,
                to: pI,
                insert: JI
              },
              selection: {
                anchor: rI
              },
              effects: [NI.k.scrollIntoView(rI, {
                y: "center"
              }), UI.of({
                from: iI,
                to: rI
              })],
              userEvent: "input"
            }
          }(EI.state, rI) : null;
        null !== EI && null !== gI ? (EI.dispatch(gI), mI && EI.focus(), setTimeout((() => {
          EI.dom.isConnected && EI.dispatch({
            effects: UI.of(null)
          })
        }), 1500)) : (0, EJ.f)(rI).then((() => {
          JI({
            message: iI("codeEditorWorld:pickCopied", {
              coords: rI
            }),
            type: "success"
          })
        }), (II => {
          console.error("Pick could not copy the coordinates", II), JI({
            message: iI("codeEditorWorld:pickPlaceCursor", {
              coords: rI
            }),
            type: "warning"
          })
        }))
      }))
    }
    var MJ = iI(42697);

    function uJ(II, JI) {
      var iI;
      if ("ExportDeclaration" === II.name) {
        var pI;
        const iI = null !== (pI = II.getChild("FunctionDeclaration")) && void 0 !== pI ? pI : II.getChild("VariableDeclaration");
        return iI ? uJ(iI, JI) : []
      }
      if ("FunctionDeclaration" === II.name || "VariableDeclaration" === II.name) return II.getChildren("VariableDefinition");
      const rI = "ExpressionStatement" === II.name ? null === (iI = II.getChild("AssignmentExpression")) || void 0 === iI ? void 0 : iI.firstChild : null;
      return "VariableName" === (null === rI || void 0 === rI ? void 0 : rI.name) ? [rI] : "MemberExpression" === (null === rI || void 0 === rI ? void 0 : rI.name) && "globalThis." === JI(rI.from, rI.from + 11) && rI.lastChild ? [rI.lastChild] : []
    }
    var xJ = iI(42614);
    const kJ = 3e3;

    function eJ(II) {
      return II >= 10 ? 5 * Math.round(II / 5) : Math.max(1, Math.round(II))
    }

    function PJ(II) {
      return II < 10 ? Math.round(10 * II) / 10 : II < 1e3 ? Math.round(II) : 100 * Math.round(II / 100)
    }

    function DJ(II) {
      const JI = Math.floor(II / 1e3);
      return JI < 60 ? {
        unit: "s",
        count: JI
      } : {
        unit: "min",
        count: Math.floor(JI / 60)
      }
    }
    var LJ = iI(9616),
      XJ = iI(1612);

    function HJ(II, JI) {
      return (0, gJ.x)(XJ.i.get().getCurrentLanguageCode(), II, JI)
    }

    function qJ() {
      return XJ.i.get().getCurrentLanguageCode() === XJ.e.ENGLISH ? LJ.n : new Map
    }

    function hJ(II, JI) {
      let {
        agoMs: iI
      } = II;
      if (null === iI || iI < 1e3) return JI("codeEditorWhatRan:justNow");
      const {
        unit: pI,
        count: rI
      } = DJ(iI);
      return JI("s" === pI ? "codeEditorWhatRan:secondsAgo" : "codeEditorWhatRan:minutesAgo", {
        count: String(rI)
      })
    }

    function ZJ(II, JI) {
      let {
        errors: iI
      } = II;
      return 1 === iI ? JI("codeEditorConsole:activityErrorsOne") : JI("codeEditorConsole:activityErrors", {
        count: String(iI)
      })
    }

    function KJ(II, JI) {
      let {
        ms: iI
      } = II;
      const pI = PJ(iI);
      return pI < 1e3 ? JI("codeEditorWhatRan:msTotal", {
        ms: String(pI)
      }) : JI("codeEditorWhatRan:secondsTotal", {
        seconds: (pI / 1e3).toFixed(1)
      })
    }

    function yJ(II, JI) {
      let iI;
      return "waiting" === II.state ? JI("codeEditorWhatRan:notYet") : (iI = "running" === II.state ? JI("codeEditorWhatRan:running", {
        count: String(eJ(II.perSecond))
      }) : 1 === II.runs ? JI("codeEditorWhatRan:ranOnce", {
        ago: hJ(II, JI)
      }) : JI("codeEditorWhatRan:ranTimes", {
        count: String(II.runs),
        ago: hJ(II, JI)
      }), iI = JI("codeEditorWhatRan:withTotal", {
        label: iI,
        total: KJ(II, JI)
      }), II.errors > 0 ? JI("codeEditorWhatRan:withErrors", {
        label: iI,
        errors: ZJ(II, JI)
      }) : iI)
    }

    function cJ(II, JI, iI) {
      const pI = iI.get(II);
      return void 0 === pI ? JI("codeEditorWhatRan:waitsForUnknown") : JI("codeEditorWhatRan:waitsFor", {
        when: pI
      })
    }
    const nJ = 1e3,
      CJ = 3e3,
      FJ = FI.x.define(),
      NJ = FI.z.define({
        create: () => null,
        update(II, JI) {
          for (const iI of JI.effects) iI.is(FJ) && (II = iI.value);
          return II
        }
      });

    function AJ(II) {
      var JI;
      return JSON.stringify(null !== (JI = null === II || void 0 === II ? void 0 : II.map((II => {
        let {
          callback: JI,
          state: iI,
          runs: pI,
          errors: rI,
          ms: mI,
          fresh: EI,
          perSecond: gI,
          agoMs: wI
        } = II;
        return [JI, iI, pI, rI, PJ(mI), EI, eJ(gI), null === wI ? null : DJ(wI)]
      }))) && void 0 !== JI ? JI : null)
    }

    function VJ(II) {
      var JI;
      let {
        source: iI,
        now: pI
      } = II;
      const {
        activity: rI,
        runs: mI
      } = iI.getState();
      return null === rI || "notStarted" === (null === (JI = (0, MJ.i)(mI)) || void 0 === JI ? void 0 : JI.verdict) ? null : function(II, JI) {
        const iI = Math.max(1, II.windowMs / 1e3);
        return II.callbacks.filter((II => {
          let {
            callback: JI
          } = II;
          return JI !== xJ.g
        })).map((II => {
          let {
            callback: pI,
            runs: rI,
            recentRuns: mI,
            errors: EI,
            ms: gI,
            lastRanAt: wI
          } = II;
          const MI = null === wI ? null : Math.max(0, JI - wI),
            uI = mI / iI;
          let xI = "waiting";
          return null !== MI && (xI = uI > 1 ? "running" : "ran"), {
            callback: pI,
            state: xI,
            runs: rI,
            errors: EI,
            ms: gI,
            fresh: null !== MI && MI <= kJ,
            perSecond: uI,
            agoMs: MI
          }
        }))
      }(rI, pI())
    }

    function bJ(II) {
      return NI.o.fromClass(class {
        constructor(JI) {
          this.view = JI, this.shown = void 0, this.clearedAt = null, this.unsubscribe = void 0, this.clock = void 0, this.shown = AJ(JI.state.field(NJ)), this.unsubscribe = II.source.subscribe((() => {
            this.refresh()
          })), this.clock = window.setInterval((() => {
            this.refresh()
          }), nJ)
        }
        refresh() {
          let JI = VJ(II);
          const iI = this.view.state.field(NJ);
          null === JI && null !== iI ? (this.clearedAt ??= II.now(), II.now() - this.clearedAt < CJ && (JI = iI)) : this.clearedAt = null;
          const pI = AJ(JI);
          pI !== this.shown && (this.shown = pI, this.view.dispatch({
            effects: FJ.of(JI)
          }))
        }
        destroy() {
          this.unsubscribe(), window.clearInterval(this.clock)
        }
      })
    }
    class WJ extends NI.q {
      constructor(II, JI) {
        super(), this.text = II, this.className = JI
      }
      eq(II) {
        return II.text === this.text && II.className === this.className
      }
      toDOM() {
        const II = document.createElement("span");
        return II.className = this.className, II.textContent = this.text, II
      }
    }
    class GJ extends NI.q {
      constructor(II, JI) {
        super(), this.title = II, this.text = JI
      }
      eq(II) {
        return II.title === this.title && II.text === this.text
      }
      toDOM() {
        const II = document.createElement("div");
        II.className = "WhatRanWaitingBox";
        const JI = document.createElement("strong");
        return JI.textContent = this.title, II.append(JI, ` ${this.text}`), II
      }
    }

    function jJ(II) {
      let {
        state: JI,
        fresh: iI,
        errors: pI
      } = II;
      return `WhatRan-${JI}${iI?" WhatRanFresh":""}${pI>0?" WhatRanErrors":""}`
    }

    function oJ(II, JI) {
      let {
        translate: iI,
        plainWords: pI
      } = JI;
      const rI = II.field(NJ);
      if (null === rI) return NI.e.none;
      const mI = new Map(rI.map((II => [II.callback, II]))),
        EI = (JI, iI) => II.sliceDoc(JI, iI),
        gI = pI(),
        wI = [];
      for (const {
          callback: MI,
          from: uI,
          to: xI
        }
        of
        function(II, JI, iI) {
          const pI = new Map;
          for (let rI = II.topNode.firstChild; null !== rI; rI = rI.nextSibling)
            for (const II of uJ(rI, JI)) {
              const mI = JI(II.from, II.to);
              iI.has(mI) && (pI.delete(mI), pI.set(mI, {
                callback: mI,
                from: rI.from,
                to: rI.to
              }))
            }
          return [...pI.values()]
        }((0, sI.pb)(II), EI, new Set(mI.keys()))) {
        const JI = mI.get(MI),
          pI = jJ(JI),
          rI = NI.e.line({
            class: `WhatRanLine ${pI}`
          }),
          EI = II.doc.lineAt(uI),
          kI = II.doc.lineAt(xI);
        for (let iI = EI.number; iI <= kI.number; iI++) wI.push(rI.range(II.doc.line(iI).from));
        const eI = new WJ(yJ(JI, iI), `WhatRanLabel ${pI}`);
        if (wI.push(NI.e.widget({
            widget: eI,
            side: 1
          }).range(EI.to)), "waiting" === JI.state) {
          const II = new GJ(iI("codeEditorWhatRan:waitingTitle"), cJ(MI, iI, gI));
          wI.push(NI.e.widget({
            widget: II,
            block: !0,
            side: 2
          }).range(EI.to))
        }
      }
      return NI.e.set(wI, !0)
    }

    function fJ(II) {
      return FI.z.define({
        create: JI => oJ(JI, II),
        update: (JI, iI) => iI.state.field(NJ) !== iI.startState.field(NJ, !1) || iI.docChanged || (0, sI.pb)(iI.state) !== (0, sI.pb)(iI.startState) ? oJ(iI.state, II) : JI,
        provide: II => NI.k.lr.from(II)
      })
    }
    var sJ = iI(56175);
    const tJ = "#e45649",
      SJ = "#383a42",
      TJ = "#696c77",
      dJ = "#986801",
      aJ = "#e5e5e6",
      OJ = "#fafafa",
      YJ = "#eaeaeb",
      RJ = "#526fff",
      QJ = NI.k.theme({
        "&": {
          color: SJ,
          backgroundColor: OJ
        },
        ".cm-content": {
          caretColor: RJ
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: RJ
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: "#d7d8de"
        },
        ".cm-panels": {
          backgroundColor: "#f0f0f1",
          color: SJ
        },
        ".cm-panels.cm-panels-top": {
          borderBottom: "2px solid #d4d4d6"
        },
        ".cm-panels.cm-panels-bottom": {
          borderTop: "2px solid #d4d4d6"
        },
        ".cm-searchMatch": {
          backgroundColor: "#72a1ff40",
          outline: "1px solid #457dff"
        },
        ".cm-searchMatch.cm-searchMatch-selected": {
          backgroundColor: "#6199ff2f"
        },
        ".cm-activeLine": {
          backgroundColor: "#383a420a"
        },
        ".cm-selectionMatch": {
          backgroundColor: "#50a14f26"
        },
        "&.cm-focused .cm-matchingBracket, &.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#4078f233"
        },
        ".cm-gutters": {
          backgroundColor: OJ,
          color: TJ,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: aJ
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#555"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: YJ
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: YJ,
          borderBottomColor: YJ
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: aJ,
            color: SJ
          }
        }
      }, {
        dark: !1
      }),
      UJ = sI.c.define([{
        tag: sJ.n.keyword,
        color: "#a626a4"
      }, {
        tag: [sJ.n.name, sJ.n.deleted, sJ.n.character, sJ.n.propertyName, sJ.n.macroName],
        color: tJ
      }, {
        tag: [sJ.n.function(sJ.n.variableName), sJ.n.labelName],
        color: "#4078f2"
      }, {
        tag: [sJ.n.color, sJ.n.constant(sJ.n.name), sJ.n.standard(sJ.n.name)],
        color: dJ
      }, {
        tag: [sJ.n.definition(sJ.n.name), sJ.n.separator],
        color: SJ
      }, {
        tag: [sJ.n.typeName, sJ.n.className, sJ.n.number, sJ.n.changed, sJ.n.annotation, sJ.n.modifier, sJ.n.self, sJ.n.namespace],
        color: "#c18401"
      }, {
        tag: [sJ.n.operator, sJ.n.operatorKeyword, sJ.n.url, sJ.n.escape, sJ.n.regexp, sJ.n.link, sJ.n.special(sJ.n.string)],
        color: "#0184bc"
      }, {
        tag: [sJ.n.meta, sJ.n.comment],
        color: TJ
      }, {
        tag: sJ.n.strong,
        fontWeight: "bold"
      }, {
        tag: sJ.n.emphasis,
        fontStyle: "italic"
      }, {
        tag: sJ.n.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: sJ.n.link,
        color: TJ,
        textDecoration: "underline"
      }, {
        tag: sJ.n.heading,
        fontWeight: "bold",
        color: tJ
      }, {
        tag: [sJ.n.atom, sJ.n.bool, sJ.n.special(sJ.n.variableName)],
        color: dJ
      }, {
        tag: [sJ.n.processingInstruction, sJ.n.string, sJ.n.inserted],
        color: "#50a14f"
      }, {
        tag: sJ.n.invalid,
        color: "#000000"
      }]),
      lJ = [QJ, (0, sI.kb)(UJ)];
    var vJ = iI(42725),
      zJ = iI(56304);
    const BJ = mI.f.define(),
      Ii = mI.g.define({
        create: () => !1,
        update(II, JI) {
          for (const iI of JI.effects) iI.is(BJ) && (II = iI.value);
          return II
        }
      }),
      Ji = [{
        action: "explain",
        label: "Explain this"
      }, {
        action: "fix",
        label: "Fix this"
      }, {
        action: "change",
        label: "Change this\u2026"
      }];

    function ii(II, JI) {
      return [Ii, mI.h.fromClass(class {
        constructor(II) {
          this.view = II, this.onDown = II => {
            const JI = II.target instanceof Element && null !== II.target.closest(".cm-tooltip");
            0 !== II.button || JI || this.view.state.field(Ii) || this.view.dispatch({
              effects: BJ.of(!0)
            })
          }, this.onUp = () => {
            this.view.state.field(Ii) && this.view.dispatch({
              effects: BJ.of(!1)
            })
          }, II.dom.addEventListener("mousedown", this.onDown), document.addEventListener("mouseup", this.onUp), window.addEventListener("blur", this.onUp)
        }
        destroy() {
          this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
        }
      }), mI.k.compute(["selection", Ii], (iI => function(II, JI, iI) {
        const pI = II.selection.main;
        return pI.empty || II.field(Ii) || II.sliceDoc(pI.from, pI.to).trim().length < 2 ? null : {
          pos: pI.from,
          above: !0,
          create: II => {
            const pI = document.createElement("div");
            pI.className = "CodeSelectionActions", pI.setAttribute("role", "toolbar"), pI.setAttribute("aria-label", "AI Helper: picked code");
            for (const {
                action: rI,
                label: mI
              }
              of Ji) {
              if (!iI && "explain" !== rI) continue;
              const EI = document.createElement("button");
              EI.type = "button", EI.textContent = mI, "change" !== rI && (EI.title = zJ.d, EI.dataset.asksAi = "true"), EI.addEventListener("mousedown", (II => {
                II.preventDefault()
              })), EI.addEventListener("click", (() => {
                const iI = II.state.selection.main;
                if (iI.empty) return;
                const pI = {
                  action: rI,
                  path: JI,
                  fromLine: II.state.doc.lineAt(iI.from).number,
                  toLine: II.state.doc.lineAt(iI.to > iI.from && II.state.doc.lineAt(iI.to).from === iI.to ? iI.to - 1 : iI.to).number,
                  text: II.state.sliceDoc(iI.from, iI.to)
                };
                bI.p.Mx("WorldCodeAiSelection", pI), II.dispatch({
                  selection: {
                    anchor: iI.to
                  }
                })
              })), pI.appendChild(EI)
            }
            return {
              dom: pI
            }
          }
        }
      }(iI, II, JI)))]
    }
    var ri = iI(42693);
    const mi = /(?:api|console)\s*\.\s*log\s*\(\s*/y,
      Ei = {
        n: "\n",
        t: "\t",
        r: "\r"
      };

    function gi(II, JI) {
      const iI = II[JI];
      let pI = "",
        rI = !1,
        mI = JI + 1;
      for (; mI < II.length && II[mI] !== iI && ("`" === iI || "\n" !== II[mI]);)
        if ("\\" !== II[mI]) "`" === iI && "$" === II[mI] && "{" === II[mI + 1] && (rI = !0), rI || (pI += II[mI]), mI++;
        else {
          var EI;
          const JI = null !== (EI = II[mI + 1]) && void 0 !== EI ? EI : "";
          var gI;
          rI || (pI += null !== (gI = Ei[JI]) && void 0 !== gI ? gI : JI), mI += 2
        } return {
        end: mI + 1,
        text: pI,
        dynamic: rI
      }
    }

    function wi(II) {
      const JI = [],
        iI = new Map,
        pI = [];
      let rI = 1,
        mI = 0;
      for (; mI < II.length;) {
        const gI = II[mI];
        if ("\n" === gI) rI++, mI++;
        else if ("/" === gI && "/" === II[mI + 1]) mI = II.indexOf("\n", mI), mI = -1 === mI ? II.length : mI;
        else if ("/" === gI && "*" === II[mI + 1]) {
          const JI = II.indexOf("*/", mI + 2),
            iI = -1 === JI ? II.length : JI + 2;
          rI += II.slice(mI, iI).split("\n").length - 1, mI = iI
        } else if ("'" === gI || '"' === gI || "`" === gI) {
          const {
            end: JI
          } = gi(II, mI);
          rI += II.slice(mI, JI).split("\n").length - 1, mI = JI
        } else if ("{" === gI) pI.push(mI++);
        else if ("}" === gI) {
          const II = pI.pop();
          void 0 !== II && iI.set(II, mI), mI++
        } else {
          var EI;
          mi.lastIndex = mI;
          if (!(/[\w$.]/.test(null !== (EI = II[mI - 1]) && void 0 !== EI ? EI : "") ? null : mi.exec(II))) {
            mI++;
            continue
          }
          const iI = mi.lastIndex,
            pI = II[iI],
            gI = "'" === pI || '"' === pI || "`" === pI ? gi(II, iI).text : "";
          JI.push({
            pos: mI,
            line: rI,
            literal: "" === gI ? null : gI
          }), mI = iI
        }
      }
      return {
        code: II,
        logCalls: JI,
        closingBrace: iI
      }
    }

    function Mi(II, JI) {
      const iI = new RegExp(`^[ \\t]*(?:export[ \\t]+)?(?:(?:const|let|var|function)[ \\t]+|globalThis[ \\t]*\\.[ \\t]*)?${pI=JI,pI.replace(/[$.*+?^()[\]{}|\\]/g,"\\$&")}[ \\t]*(?:=(?!=)|\\()`, "gm");
      var pI;
      const rI = [...II.matchAll(iI)];
      if (1 !== rI.length) return;
      const {
        index: mI
      } = rI[0];
      return {
        line: II.slice(0, mI).split("\n").length,
        index: mI,
        end: mI + rI[0][0].length
      }
    }

    function ui(II, JI) {
      var iI;
      return null === (iI = Mi(II, JI)) || void 0 === iI ? void 0 : iI.line
    }

    function xi(II, JI) {
      const iI = Mi(II.code, JI);
      if (!iI) return;
      const pI = II.code.indexOf("\n", II.code.indexOf("\n", iI.end) + 1),
        rI = -1 === pI ? II.code.length : pI;
      for (const [mI, EI] of II.closingBrace)
        if (mI >= iI.end && mI < rI) return {
          from: mI,
          to: EI
        }
    }

    function ki(II, JI, iI, pI) {
      const rI = new Map;
      for (const EI of new Set([...pI, iI])) {
        const JI = xi(II, EI);
        JI && rI.set(EI, JI)
      }
      if (iI !== xJ.g && !rI.has(iI)) return;
      const mI = II.logCalls.filter((II => {
        if (null !== II.literal && !JI.startsWith(`"${II.literal}`)) return !1;
        for (const [JI, pI] of rI)
          if (JI !== iI && II.pos > pI.from && II.pos < pI.to) return !1;
        return !0
      }));
      return 1 === mI.length ? mI[0].line : void 0
    }

    function ei(II) {
      var JI;
      const iI = II.runs.at(-1);
      return "pending" === (null === iI || void 0 === iI ? void 0 : iI.verdict) ? null : null !== (JI = null === iI || void 0 === iI ? void 0 : iI.id) && void 0 !== JI ? JI : 0
    }

    function Pi(II, JI) {
      return "notStarted" === II.kind || "notStarted" !== (null === JI || void 0 === JI ? void 0 : JI.verdict) && ("error" === II.kind || "log" === II.kind)
    }

    function Di(II, JI, iI) {
      const pI = (0, MJ.e)(II.kind);
      return {
        line: JI,
        kind: pI ? "error" : "log",
        anchor: iI,
        ...void 0 !== II.callback ? {
          callback: II.callback
        } : {},
        text: pI ? (0, ri.c)(II.text).text : II.text,
        raw: II.text,
        count: II.count,
        lastAt: II.lastAt,
        emptyValue: pI && /\b(?:undefined|null)\b/.test(II.text),
        entryIds: [II.id]
      }
    }

    function Li(II) {
      return ("error" === II.kind ? 2 : 0) + ("line" === II.anchor ? 1 : 0)
    }

    function Xi(II, JI, iI, pI) {
      var rI;
      const mI = II.runs.at(-1),
        EI = null !== (rI = null === mI || void 0 === mI ? void 0 : mI.callbacks) && void 0 !== rI ? rI : [],
        gI = new Map,
        wI = II => {
          const JI = gI.get(II.line);
          gI.set(II.line, JI ? function(II, JI) {
            const [iI, pI] = Li(JI) > Li(II) || Li(JI) === Li(II) && JI.lastAt >= II.lastAt ? [JI, II] : [II, JI];
            return {
              ...iI,
              count: iI.kind === pI.kind ? iI.count + pI.count : iI.count,
              lastAt: Math.max(iI.lastAt, pI.lastAt),
              entryIds: [...iI.entryIds, ...pI.entryIds]
            }
          }(JI, II) : II)
        };
      let MI;
      for (const uI of function(II) {
          const JI = ei(II);
          return II.entries.filter((II => II.runId === JI))
        }(II)) {
        if (!Pi(uI, mI) || !((0, MJ.e)(uI.kind) ? pI.errors : pI.logs)) continue;
        if (uI.location) {
          uI.location.path === JI && wI(Di(uI, uI.location.line, "line"));
          continue
        }
        const II = uI.codeBlock && JI === vJ.d ? xJ.g : uI.callback;
        if (void 0 === II) continue;
        if ("log" === uI.kind) {
          MI ??= wi(iI);
          const JI = ki(MI, uI.text, II, EI);
          void 0 !== JI && wI(Di(uI, JI, "line"));
          continue
        }
        const rI = II === xJ.g ? void 0 : ui(iI, II);
        void 0 !== rI && wI(Di(uI, rI, "callback"))
      }
      return [...gI.values()].sort(((II, JI) => II.line - JI.line))
    }

    function Hi(II, JI) {
      return (0, gJ.x)(XJ.i.get().getCurrentLanguageCode(), `codeEditorConsoleNotes:${II}`, JI)
    }

    function qi(II, JI, iI) {
      const pI = document.createElement(II);
      return pI.className = JI, iI.appendChild(pI), pI
    }
    class Zi {
      constructor(II) {
        this.dom = document.createElement("div"), this.title = void 0, this.value = void 0, this.count = void 0, this.where = void 0, this.stale = void 0, this.raw = void 0, this.rawText = void 0, this.dom.className = "cm-codeNotePopover", this.dom.setAttribute("role", "dialog");
        const JI = qi("div", "cm-codeNotePopoverHeader", this.dom);
        this.title = qi("strong", "cm-codeNotePopoverTitle", JI);
        const iI = qi("button", "cm-codeNotePopoverClose", JI);
        iI.type = "button", iI.textContent = "\xd7", iI.setAttribute("aria-label", Hi("close")), iI.addEventListener("mousedown", (II => {
          II.preventDefault()
        })), iI.addEventListener("click", II), this.value = qi("pre", "cm-codeNotePopoverValue", this.dom), this.count = qi("div", "cm-codeNotePopoverCount", this.dom), this.where = qi("div", "cm-codeNotePopoverWhere", this.dom), this.stale = qi("div", "cm-codeNotePopoverStale", this.dom), this.stale.textContent = Hi("stale"), this.raw = qi("details", "cm-codeNotePopoverRaw", this.dom), qi("summary", "", this.raw).textContent = Hi("raw"), this.rawText = qi("pre", "", this.raw)
      }
      show(II) {
        var JI;
        const iI = "error" === II.kind;
        this.dom.classList.toggle("cm-codeNotePopoverError", iI), this.title.textContent = iI ? II.text : Hi("logTitle"), this.value.hidden = iI, this.value.textContent = iI ? "" : II.text, this.count.hidden = II.count < 2, this.count.textContent = Hi(iI ? "happened" : "printed", {
          count: String(II.count)
        }), this.where.textContent = Hi(function(II) {
          return "log" === II.kind ? "whereLog" : "callback" === II.anchor ? "whereCallback" : II.emptyValue ? "whereEmpty" : "whereLine"
        }(II), {
          callback: null !== (JI = II.callback) && void 0 !== JI ? JI : ""
        }), this.stale.hidden = !II.stale, this.raw.hidden = !iI || II.raw === II.text, this.rawText.textContent = II.raw
      }
    }
    const Ki = 3,
      yi = 250,
      ci = new WeakMap,
      ni = FI.x.define(),
      Ci = FI.x.define();

    function Fi(II, JI, iI) {
      return JI.notes.flatMap((pI => {
        const rI = function(II, JI, iI) {
          if (iI < 1 || iI > II.lines) return null;
          const {
            from: pI,
            to: rI
          } = II.line(iI);
          return {
            pos: JI.mapPos(pI, 1),
            stale: !1 !== JI.touchesRange(pI, rI)
          }
        }(JI.ran, JI.changes, pI.line);
        return rI ? [{
          ...pI,
          path: II,
          lineNow: iI.lineAt(rI.pos).number,
          stale: rI.stale || JI.lostEdits
        }] : []
      }))
    }

    function Ni(II) {
      return JSON.stringify(II.map((II => {
        let {
          line: JI,
          kind: iI,
          anchor: pI,
          count: rI,
          text: mI
        } = II;
        return [JI, iI, pI, rI, mI]
      })))
    }
    class Ai extends NI.q {
      constructor(II, JI) {
        super(), this.note = II, this.toggle = JI
      }
      eq(II) {
        const [JI, iI] = [this.note, II.note];
        return JI.line === iI.line && JI.kind === iI.kind && JI.anchor === iI.anchor && JI.text === iI.text && JI.count === iI.count && JI.stale === iI.stale
      }
      toDOM() {
        const {
          note: II
        } = this, JI = document.createElement("span");
        JI.className = `cm-codeNoteChip cm-codeNote-${II.kind}`, JI.classList.toggle("cm-codeNoteSomewhere", "callback" === II.anchor), JI.classList.toggle("cm-codeNoteStale", II.stale), JI.setAttribute("role", "button"), JI.title = II.text;
        const iI = document.createElement("span");
        if (iI.className = "cm-codeNoteChipText", iI.textContent = function(II) {
            return "log" === II.kind ? II.text : (0, ri.c)(II.raw, void 0, !1).text.replace(/^Your code hit an error: /, "")
          }(II), JI.appendChild(iI), II.count > 1) {
          const iI = document.createElement("span");
          iI.className = "cm-codeNoteChipCount", iI.textContent = `\xd7${II.count}`, JI.appendChild(iI)
        }
        return JI.addEventListener("mousedown", (II => {
          II.preventDefault()
        })), JI.addEventListener("click", (() => {
          this.toggle(II.line)
        })), JI
      }
    }
    class Vi extends NI.n {
      constructor(II) {
        super(), this.note = II
      }
      eq(II) {
        var JI, iI, pI, rI, mI, EI;
        return (null === (JI = this.note) || void 0 === JI ? void 0 : JI.kind) === (null === (iI = II.note) || void 0 === iI ? void 0 : iI.kind) && (null === (pI = this.note) || void 0 === pI ? void 0 : pI.anchor) === (null === (rI = II.note) || void 0 === rI ? void 0 : rI.anchor) && (null === (mI = this.note) || void 0 === mI ? void 0 : mI.stale) === (null === (EI = II.note) || void 0 === EI ? void 0 : EI.stale)
      }
      toDOM() {
        const II = document.createElement("span"),
          {
            note: JI
          } = this;
        return II.className = JI ? `cm-codeNoteDot cm-codeNote-${JI.kind}` : "cm-codeNoteDot", II.classList.toggle("cm-codeNoteSomewhere", "callback" === (null === JI || void 0 === JI ? void 0 : JI.anchor)), II.classList.toggle("cm-codeNoteStale", !0 === (null === JI || void 0 === JI ? void 0 : JI.stale)), II
      }
    }

    function bi(II, JI, iI) {
      var pI;
      if (!JI.errors && !JI.logs) return [];
      const rI = null !== (pI = ci.get(iI)) && void 0 !== pI ? pI : new Map;
      ci.set(iI, rI);
      const mI = FI.z.define({
          create(pI) {
            const mI = iI.getState(),
              EI = ei(mI),
              gI = rI.get(II),
              wI = {
                ran: pI.doc,
                changes: FI.ChangeSet.empty(pI.doc.length),
                lostEdits: !1
              };
            let MI = wI;
            gI && gI.runKey === EI && (MI = gI.changes.apply(gI.ran).eq(pI.doc) ? gI : {
              ...wI,
              lostEdits: !0
            });
            const uI = null === EI ? [] : Xi(mI, II, MI.ran.toString(), JI),
              xI = {
                runKey: EI,
                ran: MI.ran,
                changes: MI.changes,
                lostEdits: MI.lostEdits,
                notes: uI,
                openLine: null
              };
            return {
              ...xI,
              placed: Fi(II, xI, pI.doc)
            }
          },
          update(JI, iI) {
            let pI = JI;
            iI.docChanged && (pI = {
              ...pI,
              changes: pI.changes.compose(iI.changes)
            });
            for (const II of iI.effects)
              if (II.is(ni)) {
                const {
                  runKey: JI,
                  notes: rI
                } = II.value, mI = JI !== pI.runKey;
                mI && null !== pI.runKey && (pI = {
                  ...pI,
                  ran: iI.state.doc,
                  changes: FI.ChangeSet.empty(iI.state.doc.length),
                  lostEdits: !1
                }), pI = {
                  ...pI,
                  runKey: JI,
                  notes: rI,
                  openLine: mI ? null : pI.openLine
                }
              } else II.is(Ci) && (pI = {
                ...pI,
                openLine: II.value
              });
            return pI === JI ? JI : {
              ...pI,
              placed: Fi(II, pI, iI.state.doc)
            }
          },
          provide: II => NI.ab.compute([II], (JI => {
            const {
              openLine: iI,
              placed: pI
            } = JI.field(II), rI = pI.find((II => II.line === iI));
            return rI ? {
              pos: JI.doc.line(rI.lineNow).to,
              above: !1,
              create: gI(rI.line)
            } : null
          }))
        }),
        EI = new Map;

      function gI(II) {
        let JI = EI.get(II);
        return JI || (JI = JI => {
          const iI = new Zi((() => {
              JI.dispatch({
                effects: Ci.of(null)
              })
            })),
            pI = JI => {
              const pI = JI.field(mI).placed.find((JI => JI.line === II));
              pI && iI.show(pI)
            };
          return pI(JI.state), {
            dom: iI.dom,
            update: II => {
              pI(II.state)
            }
          }
        }, EI.set(II, JI)), JI
      }
      const wI = NI.o.fromClass(class {
        constructor(II) {
          this.view = II, this.lr = void 0, this.timer = null, this.unsubscribe = void 0, this.toggle = II => {
            const JI = this.view.state.field(mI).openLine;
            this.view.dispatch({
              effects: Ci.of(JI === II ? null : II)
            })
          }, this.lr = this.chips(), this.unsubscribe = iI.subscribe((() => {
            this.schedule()
          }))
        }
        update(JI) {
          const iI = JI.state.field(mI);
          (JI.docChanged || JI.viewportChanged || JI.startState.field(mI) !== iI) && (this.lr = this.chips()), JI.docChanged && this.schedule(), rI.set(II, iI)
        }
        destroy() {
          var II;
          window.clearTimeout(null !== (II = this.timer) && void 0 !== II ? II : void 0), this.unsubscribe()
        }
        chips() {
          const {
            state: II
          } = this.view, JI = [... function(II, JI, iI) {
            const pI = II.filter(JI).sort(((II, JI) => Li(JI) - Li(II) || II.line - JI.line));
            return new Set(pI.slice(0, iI))
          }(II.field(mI).placed, (JI => {
            const {
              from: iI,
              to: pI
            } = II.doc.line(JI.lineNow);
            return this.view.ciI.some((II => II.from <= pI && II.to >= iI))
          }), Ki)].map((JI => NI.e.widget({
            widget: new Ai(JI, this.toggle),
            side: 1
          }).range(II.doc.line(JI.lineNow).to)));
          return NI.e.set(JI, !0)
        }
        schedule() {
          null === this.timer && (this.timer = window.setTimeout((() => {
            this.timer = null, this.refresh()
          }), yi))
        }
        refresh() {
          const pI = iI.getState(),
            rI = ei(pI),
            EI = this.view.state.field(mI),
            gI = rI !== EI.runKey && null !== EI.runKey ? this.view.state.doc : EI.ran,
            wI = null === rI ? [] : Xi(pI, II, gI.toString(), JI);
          rI === EI.runKey && Ni(wI) === Ni(EI.notes) || this.view.dispatch({
            effects: ni.of({
              runKey: rI,
              notes: wI
            })
          })
        }
      }, {
        provide: II => NI.k.lr.of((JI => {
          var iI, pI;
          return null !== (iI = null === (pI = JI.plugin(II)) || void 0 === pI ? void 0 : pI.lr) && void 0 !== iI ? iI : NI.e.none
        }))
      });
      return [mI, wI, (0, NI.B)({
        class: "cm-codeNotesGutter",
        markers: II => {
          const {
            doc: JI
          } = II.state, iI = II.state.field(mI).placed.map((II => new Vi(II).range(JI.line(II.lineNow).from)));
          return FI.v.of(iI, !0)
        },
        initialSpacer: () => new Vi(null),
        domEventHandlers: {
          mousedown: (II, JI, iI) => {
            const pI = ((II, JI) => {
              const {
                placed: iI,
                openLine: pI
              } = II.state.field(mI), rI = iI.find((II => II.lineNow === JI));
              return !!rI && (II.dispatch({
                effects: Ci.of(pI === rI.line ? null : rI.line)
              }), !0)
            })(II, II.state.doc.lineAt(JI.from).number);
            return pI && iI.preventDefault(), pI
          }
        }
      })]
    }
    var Wi = iI(42676);

    function Gi(II, JI, iI) {
      const pI = iI || "\n",
        rI = II.getSourceFile(JI);
      (null === rI || void 0 === rI ? void 0 : rI.text) !== pI && (rI && II.deleteFile(JI), II.createFile(JI, pI))
    }
    const ji = new WeakMap;

    function oi(II, JI) {
      let iI;
      const pI = new Map;
      return rI => {
        var mI, EI, gI;
        null === (mI = iI) || void 0 === mI || mI.disconnect(), iI = new si;
        const wI = iI.whenVisible,
          MI = II.languageService.getCompletionsAtPosition(JI, rI.pos, {}),
          uI = II.getSourceFile(JI);
        if (!MI) return {
          from: rI.pos,
          options: []
        };
        let xI = null !== (EI = null === (gI = MI.optionalReplacementSpan) || void 0 === gI ? void 0 : gI.start) && void 0 !== EI ? EI : rI.pos;
        if (!MI.optionalReplacementSpan) {
          const II = rI.state.doc.sliceString(0, rI.pos);
          for (; xI > 0 && /[\w$]/.test(II[xI - 1]);) xI--
        }
        const kI = MI.entries.filter((II => II.kind !== DI().ScriptElementKind.warning));
        return {
          from: xI,
          options: kI.map((iI => {
            var mI, EI, gI, MI;
            const kI = null !== (mI = null === (EI = iI.replacementSpan) || void 0 === EI ? void 0 : EI.start) && void 0 !== mI ? mI : xI,
              eI = iI.replacementSpan ? iI.replacementSpan.start + iI.replacementSpan.length : rI.pos,
              PI = null !== (gI = iI.insertText) && void 0 !== gI ? gI : iI.name;
            let LI;
            const XI = () => (LI || II.getSourceFile(JI) !== uI || (LI = II.languageService.getCompletionEntryDetails(JI, rI.pos, iI.name, {}, iI.source, {}, iI.data)), LI),
              HI = {
                label: iI.name,
                info: () => {
                  var II;
                  const JI = DI().displayPartsToString(null === (II = XI()) || void 0 === II ? void 0 : II.documentation);
                  return JI ? document.createTextNode(JI) : null
                },
                apply: II => {
                  II.dispatch({
                    changes: {
                      from: kI,
                      to: eI,
                      insert: PI
                    },
                    selection: {
                      anchor: kI + PI.length
                    }
                  })
                }
              };
            return ji.set(HI, {
              details: XI,
              whenVisible: wI,
              knownType: pI,
              typeKey: `${iI.name}\0${null!==(MI=iI.source)&&void 0!==MI?MI:""}`
            }), HI
          }))
        }
      }
    }
    const fi = {
      position: 80,
      render(II) {
        const JI = ji.get(II);
        if (!JI) return null;
        const iI = document.createElement("span");
        return iI.className = "cm-completionDetail", iI.textContent = JI.knownType.get(JI.typeKey) || "\xa0", JI.whenVisible(iI, (() => {
          const II = JI.details();
          if (II) {
            const pI = DI().displayPartsToString(II.displayParts);
            JI.knownType.set(JI.typeKey, pI), iI.textContent = pI || "\xa0"
          }
        })), iI
      }
    };
    class si {
      constructor() {
        this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((II => {
          for (const pI of II) {
            var JI, iI;
            if (pI.isIntersecting) null === (JI = this.observer) || void 0 === JI || JI.unobserve(pI.target), null === (iI = this.callbacks.get(pI.target)) || void 0 === iI || iI()
          }
        })), this.whenVisible = (II, JI) => {
          this.observer ? (this.callbacks.set(II, JI), this.observer.observe(II)) : JI()
        }
      }
      disconnect() {
        var II;
        null === (II = this.observer) || void 0 === II || II.disconnect()
      }
    }
    var ti = iI(1453);
    const Si = new Set(["(", "{", "[", "<"]),
      Ti = new Set([")", "}", "]", ">"]),
      di = {
        text: "var(--codeTooltipText, white)",
        parameterName: "var(--codeTooltipParameterName, orange)",
        parameter: "var(--codeTooltipParameter, cyan)",
        suffix: "var(--codeTooltipSuffix, pink)",
        docs: "var(--codeTooltipDocs, gray)"
      };

    function ai(II) {
      let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;

      function iI(II, JI) {
        let iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const pI = [];
        for (const rI of II) {
          let II;
          II = "punctuation" === rI.kind ? di.text : "parameterName" === rI.kind ? di.parameterName : JI, pI.push({
            str: rI.text,
            style: {
              color: II,
              opacity: iI ? .5 : void 0
            }
          })
        }
        return pI
      }
      const pI = [];
      if (pI.push(...iI(II.prefixDisplayParts, di.text)), II.parameters.length > 0) {
        pI.push("\n");
        for (let rI = 0; rI < II.parameters.length; rI++) {
          const mI = II.parameters[rI];
          pI.push("\t"), pI.push(...iI(mI.displayParts, di.parameter, null !== JI && rI !== JI)), pI.push("\n")
        }
      }
      return pI.push(...iI(II.suffixDisplayParts, di.suffix)), II.documentation && (pI.push("\n\n"), pI.push(...iI(II.documentation, di.docs))), pI
    }
    var Oi = function(II) {
      return II[II.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", II[II.DuplicateIdentifier = 2300] = "DuplicateIdentifier", II
    }(Oi || {});
    const Yi = new Set([Oi.DuplicateIdentifier]),
      Ri = new Set([Oi.VariableDefinedElsewhere]),
      Qi = new Set([]),
      Ui = "/index.js";

    function li(II) {
      return "/" + II
    }

    function vi(II) {
      return !!II && ((0, ZI.t)(II) || (0, ZI.p)(II))
    }

    function zi(II, JI, iI) {
      return () => {
        let pI = [...JI.languageService.getSemanticDiagnostics(iI), ...JI.languageService.getSyntacticDiagnostics(iI)];
        return pI = pI.filter((II => !(0, cI.G)(II.start) && !(0, cI.G)(II.length) && !Yi.has(II.code))), II || (pI = pI.filter((II => !Ri.has(II.code)))), pI.map((II => ({
          from: II.start,
          to: II.start + II.length,
          message: "string" === typeof II.messageText ? II.messageText : II.messageText.messageText,
          severity: Qi.has(II.code) ? "warning" : "error"
        })))
      }
    }

    function Bi(II) {
      return JI => {
        const iI = document.createElement("div");
        iI.className = "CodeEditorTooltip";
        let pI = !1;
        return queueMicrotask((() => {
          pI || (gI.render((0, ti.jsx)(kI.c, {
            text: II
          }), iI), JI.requestMeasure())
        })), {
          dom: iI,
          destroy() {
            pI = !0, queueMicrotask((() => {
              gI.unmountComponentAtNode(iI)
            }))
          }
        }
      }
    }

    function Ip(II, JI, iI) {
      return pI => {
        var rI;
        if (!JI) return [];
        const mI = null === (rI = pI.selection.Lk[0]) || void 0 === rI ? void 0 : rI.head;
        if (void 0 === mI) return [];
        const EI = II.languageService.getSignatureHelpItems(iI, mI, {});
        if (!EI || !EI.items.length) return [];
        const gI = EI.applicableSpan.start - EI.items[0].prefixDisplayParts.map((II => II.text)).join("").length,
          wI = EI.applicableSpan.start,
          MI = pI.doc.lineAt(mI),
          uI = MI.from,
          xI = Math.min(MI.to, mI);
        let kI, eI;
        return gI < uI ? (kI = uI, eI = xI) : (kI = gI, eI = wI), [{
          pos: kI,
          end: eI,
          above: !1,
          create: Bi(ai(EI.items[0], EI.argumentIndex))
        }]
      }
    }

    function Jp(II, JI) {
      return (iI, pI, rI) => {
        const mI = II.languageService.getQuickInfoAtPosition(JI, pI);
        if (!mI) return [];
        const EI = mI.textSpan.start,
          gI = mI.textSpan.start + mI.textSpan.length;
        if (pI < EI || pI >= gI) return [];
        if (mI.kind === DI().ScriptElementKind.memberFunctionElement || mI.kind === DI().ScriptElementKind.variableElement && "declare" === mI.kindModifiers) {
          const II = mI.displayParts.findIndex((II => "space" === II.kind)); - 1 !== II && (mI.displayParts = mI.displayParts.slice(II));
          const JI = {
              prefixDisplayParts: [],
              parameters: [],
              suffixDisplayParts: [],
              documentation: []
            },
            iI = mI.displayParts.findIndex((II => "punctuation" === II.kind && "(" === II.text)); - 1 !== iI && (JI.prefixDisplayParts = mI.displayParts.slice(0, iI + 1), mI.displayParts = mI.displayParts.slice(iI + 1));
          const pI = mI.displayParts.findLastIndex((II => "punctuation" === II.kind && ")" === II.text)); - 1 !== pI && (JI.suffixDisplayParts = mI.displayParts.slice(pI), mI.displayParts = mI.displayParts.slice(0, pI));
          let rI = 0,
            wI = [];
          for (const EI of mI.displayParts)
            if (Si.has(EI.text) ? rI++ : Ti.has(EI.text) && rI--, "lineBreak" !== EI.kind) {
              if ("space" === EI.kind) {
                if (0 === wI.length) continue;
                wI.push({
                  kind: "space",
                  text: " "
                })
              } else wI.push(EI);
              0 === rI && "," === EI.text && (JI.parameters.push({
                displayParts: wI
              }), wI = [])
            } return wI.length > 0 && JI.parameters.push({
            displayParts: wI
          }), JI.documentation = mI.documentation, [{
            pos: EI,
            end: gI,
            above: !0,
            create: Bi(ai(JI))
          }]
        }
        const wI = [];
        for (const II of mI.displayParts) wI.push({
          str: II.text,
          style: {
            color: di.text
          }
        });
        if (mI.documentation) {
          wI.push("\n\n");
          for (const II of mI.documentation) wI.push({
            str: II.text,
            style: {
              color: di.docs
            }
          })
        }
        return [{
          pos: EI,
          end: gI,
          above: !0,
          create: Bi(wI)
        }]
      }
    }
    const ip = {
      indentSize: 4,
      tabSize: 4,
      newLineCharacter: "\n",
      convertTabsToSpaces: !0,
      insertSpaceAfterCommaDelimiter: !0,
      insertSpaceAfterSemicolonInForStatements: !0,
      insertSpaceBeforeAndAfterBinaryOperators: !0,
      insertSpaceAfterKeywordsInControlFlowStatements: !0,
      insertSpaceAfterFunctionKeywordForAnonymousFunctions: !0,
      insertSpaceBeforeFunctionParenthesis: !1,
      insertSpaceAfterOpeningAndBeforeClosingNonemptyParenthesis: !1,
      insertSpaceAfterOpeningAndBeforeClosingNonemptyBrackets: !1,
      insertSpaceAfterOpeningAndBeforeClosingNonemptyBraces: !0,
      insertSpaceAfterOpeningAndBeforeClosingTemplateStringBraces: !1,
      insertSpaceAfterOpeningAndBeforeClosingJsxExpressionBraces: !1,
      insertSpaceAfterTypeAssertion: !1,
      placeOpenBraceOnNewLineForFunctions: !1,
      placeOpenBraceOnNewLineForControlBlocks: !1,
      semicolons: DI().SemicolonPreference.Insert
    };
    const pp = mI.f.define(),
      rp = {
        lineNumbers: !0,
        tabSize: 4
      };

    function mp(II) {
      let {
        isLobbyCode: JI,
        code: iI,
        onChange: gI,
        canEditCode: kI,
        setTemporaryMessage: PI,
        onEscape: cI,
        showTooltips: YI,
        lightMode: RI,
        collabState: UI,
        onRemoteDocChange: lI,
        files: vI,
        activePath: zI,
        pluginName: IJ,
        pluginFile: JJ,
        pluginSource: iJ,
        setActiveDocReplacer: rJ,
        showAiHints: EJ,
        canAiChangeCode: gJ = kI,
        consoleStore: MJ
      } = II;
      const [uJ, xJ] = (0, EI.useState)(null), kJ = null === UI || void 0 === UI ? void 0 : UI.version, eJ = null === UI || void 0 === UI ? void 0 : UI.clientID, PJ = (0, EI.useRef)({
        isLobbyCode: JI,
        files: vI,
        code: iI,
        activePath: zI
      }), DJ = (0, EI.useRef)(lI);
      DJ.current = lI;
      const LJ = (0, EI.useRef)(null),
        XJ = (0, EI.useRef)(UI);
      XJ.current = UI;
      const hJ = (0, EI.useRef)(null),
        ZJ = (0, EI.useRef)(null),
        KJ = (0, EI.useRef)(null),
        yJ = (0, EI.useRef)(cI);
      yJ.current = cI;
      const cJ = (0, EI.useRef)(iI);
      cJ.current = iI;
      const nJ = (0, EI.useRef)(iJ);
      nJ.current = iJ;
      const [CJ] = (0, Wi.x)(Wi.o), [FJ] = (0, Wi.x)(Wi.s), [AJ] = (0, Wi.x)(Wi.w), WJ = function(II, JI, iI, pI) {
        return iI ? `/plugin-preview/${iI}/${null!==pI&&void 0!==pI?pI:"index.ts"}` : II ? li(null !== JI && void 0 !== JI ? JI : hI.g) : Ui
      }(JI, zI, IJ, JJ);
      (0, EI.useEffect)((() => {
        !async function() {
          const {
            isLobbyCode: II,
            files: JI,
            code: iI,
            activePath: pI
          } = PJ.current, rI = {
            allowJs: !0,
            checkJs: !1,
            noLib: !0,
            strict: !1,
            module: DI().ModuleKind.ESNext,
            moduleResolution: DI().ModuleResolutionKind.Bundler,
            target: DI().ScriptTarget.ES2015,
            paths: {
              "@bloxd": ["/node_modules/@bloxd/index.d.ts"],
              ...Object.fromEntries(Object.values(qI.i).map((II => [II.specifier, [II.typesVfsPath]])))
            }
          }, mI = new Map, EI = [];
          if (II) {
            const II = null !== JI && void 0 !== JI ? JI : {
              [hI.g]: iI || "\n"
            };
            for (const [JI, iI] of Object.entries(II)) {
              const II = li(JI);
              mI.set(II, iI || "\n"), EI.push(II)
            }
            const rI = li(null !== pI && void 0 !== pI ? pI : hI.g);
            mI.has(rI) ? mI.set(rI, iI || "\n") : (mI.set(rI, iI || "\n"), EI.push(rI)), mI.set("/node_modules/@bloxd/index.d.ts", uI.default), EI.push("/node_modules/@bloxd/index.d.ts");
            for (const JI of Object.values(qI.i)) {
              mI.set(JI.typesVfsPath, JI.types), EI.push(JI.typesVfsPath);
              for (const [II, iI] of Object.entries(JI.files)) {
                const pI = `/plugin-preview/${JI.name}/${II}`;
                mI.set(pI, iI || "\n"), EI.push(pI)
              }
            }
          } else mI.set(Ui, iI || "\n"), EI.push(Ui);
          mI.set("/globals.d.ts", II ? MI.c : wI.b), mI.set("/lib.d.ts", xI.b), EI.push("/globals.d.ts", "/lib.d.ts");
          const gI = eI.e(mI),
            kI = eI.i(gI, EI, DI(), rI);
          xJ({
            Vx: kI,
            fsMap: mI
          })
        }()
      }), []), (0, EI.useEffect)((() => {
        var II, pI;
        if (!uJ || !JI) return;
        const {
          Vx: rI,
          fsMap: mI
        } = uJ;
        if (function(II, JI, iI) {
            const pI = new Set;
            for (const [rI, mI] of Object.entries(iI)) {
              const iI = li(rI);
              pI.add(iI);
              const EI = mI || "\n";
              JI.get(iI) !== EI && (JI.set(iI, EI), Gi(II, iI, EI))
            }
            for (const rI of [...JI.keys()]) "/globals.d.ts" === rI || "/lib.d.ts" === rI || rI.startsWith("/node_modules/") || rI.startsWith("/plugin-preview/") || pI.has(rI) || (JI.delete(rI), II.getSourceFile(rI) && II.deleteFile(rI))
          }(rI, mI, null !== vI && void 0 !== vI ? vI : {
            [hI.g]: iI || "\n"
          }), IJ) return void Gi(rI, WJ, iJ || "\n");
        const EI = null !== (II = null === (pI = LJ.current) || void 0 === pI ? void 0 : pI.state.doc.toString()) && void 0 !== II ? II : iI;
        Gi(rI, WJ, EI || "\n")
      }), [vI, zI, uJ, IJ, iJ, WJ, iI, JI]), (0, EI.useEffect)((() => {
        if (!uJ) return;
        const {
          Vx: II
        } = uJ;
        Gi(II, WJ, (IJ ? iJ : iI) || "\n")
      }), [iI, IJ, iJ, WJ, uJ]), (0, EI.useEffect)((() => () => {
        ZJ.current && (ZJ.current(), ZJ.current = null)
      }), []), (0, EI.useEffect)((() => (rJ(((II, JI) => {
        if (IJ) return !1;
        const iI = LJ.current,
          pI = XJ.current,
          rI = pI ? (0, ZI.B)(pI.docKey) : null;
        if (!iI || !pI || hJ.current !== pI.clientID || II !== rI) return !1;
        const mI = iI.state.doc.toString();
        return mI !== JI && iI.dispatch({
          changes: {
            from: 0,
            to: mI.length,
            insert: JI
          }
        }), !0
      })), () => {
        LJ.current = null, hJ.current = null, rJ(null)
      })), [rJ, IJ]);
      const GJ = JI ? IJ ? null : null !== zI && void 0 !== zI ? zI : hI.g : vJ.d,
        jJ = mJ(LJ, GJ);
      wJ(LJ, PI), (0, yI.d)("FormatCode", (() => {
        if (!uJ || !LJ.current || IJ) return;
        const {
          Vx: II,
          fsMap: iI
        } = uJ, pI = II.getSourceFile(WJ).getFullText();
        let rI = 0;
        if (JI && vI)
          for (const [JI, gI] of Object.entries(vI)) JI !== (null !== zI && void 0 !== zI ? zI : hI.g) && (rI += gI.length);
        const mI = function(II, JI, iI, pI, rI) {
          const mI = II.languageService.getFormattingEditsForDocument(pI, ip);
          if (!mI.length) return nI.c.error("Code is already formatted.");
          mI.sort(((II, JI) => JI.span.start - II.span.start));
          let EI = II.getSourceFile(pI).getFullText();
          for (const gI of mI) EI = EI.slice(0, gI.span.start) + gI.GE + EI.slice(gI.span.start + gI.span.length);
          return EI !== (iI ? (0, KI.j)(EI, rI) : (0, KI.h)(EI)) ? nI.c.error("Formatting the code will go beyond the character limit.") : nI.c.value(EI)
        }(II, 0, JI, WJ, rI);
        if (mI.isError()) return void PI({
          message: mI.asError().message,
          type: "warning"
        });
        const EI = mI.getValue();
        EI && (LJ.current.dispatch({
          changes: {
            from: 0,
            to: pI.length,
            insert: EI
          },
          selection: {
            anchor: EI.length
          }
        }), Gi(II, WJ, EI), gI(EI))
      }));
      const oJ = (0, EI.useMemo)((() => {
        if (!uJ) return [];
        const {
          Vx: II,
          fsMap: iI
        } = uJ;
        ! function(II, JI, iI, pI) {
          if (II.getSourceFile(iI)) return;
          const rI = pI || "\n";
          JI.set(iI, rI), II.createFile(iI, rI)
        }(II, iI, WJ, (IJ ? nJ.current : cJ.current) || "\n");
        const EI = JI && vi(IJ ? null !== JJ && void 0 !== JJ ? JJ : "index.ts" : zI),
          gI = [(0, rI.d)({
            jsx: !1,
            typescript: EI
          }), mI.e.highest(mI.c.domEventHandlers({
            keydown: II => (II.stopPropagation(), !1)
          })), mI.e.lowest(mI.c.domEventHandlers({
            keydown: II => "Escape" === II.key && (yJ.current(), !0)
          })), (0, pI.e)({
            override: [oi(II, WJ)],
            addToOptions: [fi]
          }), NI.o.fromClass(class {
            constructor(II) {
              this.view = II, this.timeout = null, this.scheduleParse()
            }
            update(II) {
              (II.docChanged || II.viewportChanged) && this.scheduleParse()
            }
            destroy() {
              null !== this.timeout && (clearTimeout(this.timeout), this.timeout = null)
            }
            scheduleParse() {
              null === this.timeout && (this.timeout = setTimeout((() => {
                this.timeout = null;
                const II = this.view.viewport.to;
                (0, sI.lb)(this.view.state, II) || (0, sI.K)(this.view, II, tI) || this.scheduleParse()
              }), SI))
            }
          }), ...BI, ...pJ, mI.c.lineWrapping, mI.g.define({
            create: Ip(II, YI, WJ),
            update(JI, iI) {
              const pI = iI.effects.some((II => II.is(pp)));
              return iI.docChanged || iI.selection || pI ? (Gi(II, WJ, iI.state.doc.toString()), Ip(II, YI, WJ)(iI.state)) : JI
            },
            provide: II => mI.k.computeN([II], (JI => JI.field(II)))
          }), (0, mI.j)(Jp(II, WJ)), (0, XI.f)(zi(JI, II, WJ)), mI.h.fromClass(class {
            constructor(II) {
              this.view = II, this.searchPanel = null
            }
            update(II) {
              const JI = II.view.dom.querySelector(".cm-search");
              if (JI !== this.searchPanel) {
                if (this.searchPanel = JI, !this.searchPanel) return;
                this.searchPanel.addEventListener("keydown", (II => {
                  "Escape" === II.key && (0, LI.c)(this.view), II.stopPropagation()
                }))
              }
            }
          })];
        var wI;
        JI && !IJ && AJ && gI.push((wI = {
          source: GI.f,
          now: Date.now,
          translate: HJ,
          plainWords: qJ
        }, [NJ.init((() => VJ(wI))), bJ(wI), fJ(wI)])), EJ && !IJ && gI.push(ii(JI ? null !== zI && void 0 !== zI ? zI : hI.g : vJ.d, gJ)), MJ && !IJ && gI.push(bi(JI ? null !== zI && void 0 !== zI ? zI : hI.g : vJ.d, {
          errors: CJ,
          logs: FJ
        }, MJ));
        const MI = XJ.current;
        if (MI && !IJ) {
          gI.push(... function(II, JI, iI, pI, rI) {
            let mI = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const EI = (0, ZI.B)(iI),
              gI = NI.o.fromClass(class {
                constructor(II) {
                  this.view = II, this.pushing = !1, this.pushTimeout = null, this.pushDelayTimeout = null, this.cursorTimeout = null, this.lastPushTime = 0, this.pulling = !1, this.pullPending = !1, this.lastCursorSent = 0, this.destroyed = !1, this.subToken = void 0, this.queuedRuns = [], this.runToken = void 0, this.subToken = bI.p.subscribe("codeCollab", (II => {
                    II.docKey === EI && II.type === ZI.i.Updates && (II.updates ? this.applyUpdates(II.updates) : this.pull())
                  })), this.runToken = bI.p.subscribe("codeCollabRun", (II => {
                    II.docKey === EI && (this.queuedRuns.push({
                      runId: II.runId,
                      queuedAt: Date.now()
                    }), this.sendRuns())
                  })), this.pull()
                }
                sendRuns() {
                  if ((0, CI.l)(this.view.state).length > 0) return;
                  const II = Date.now() - GI.e / 2;
                  for (const {
                      runId: JI,
                      queuedAt: iI
                    }
                    of this.queuedRuns) iI >= II && AI.gameBridge.send("sendCodeCollab", {
                    yp: ZI.e.Run,
                    cp: EI,
                    np: JI
                  });
                  this.queuedRuns = []
                }
                applyUpdates(II) {
                  const JI = JSON.parse(II).map((II => ({
                    clientID: II.clientID,
                    changes: FI.ChangeSet.fromJSON(II.changes)
                  })));
                  JI.length > 0 && (this.view.dispatch((0, CI.k)(this.view.state, JI)), rI && rI(this.view.state.doc.toString())), this.clearPushState(), this.push(), this.sendRuns()
                }
                clearPushState() {
                  this.pushing = !1, this.pushTimeout && (clearTimeout(this.pushTimeout), this.pushTimeout = null), this.pushDelayTimeout && (clearTimeout(this.pushDelayTimeout), this.pushDelayTimeout = null)
                }
                update(II) {
                  mI && (II.docChanged && this.push(), this.sendCursor())
                }
                push() {
                  const II = (0, CI.l)(this.view.state);
                  if (this.pushing || !II.length) return;
                  const JI = Date.now() - this.lastPushTime;
                  if (JI < fI) return void(this.pushDelayTimeout || (this.pushDelayTimeout = setTimeout((() => {
                    this.pushDelayTimeout = null, this.push()
                  }), fI - JI)));
                  this.pushing = !0, this.lastPushTime = Date.now(), this.pushTimeout = setTimeout((() => {
                    this.clearPushState(), this.push()
                  }), jI);
                  const iI = (0, CI.g)(this.view.state),
                    rI = II.map((II => ({
                      clientID: II.clientID,
                      changes: II.changes.toJSON()
                    }))),
                    mI = JSON.stringify(rI);
                  mI.length <= ZI.j ? AI.gameBridge.send("sendCodeCollab", {
                    yp: ZI.e.Push,
                    cp: EI,
                    np: iI,
                    Np: mI
                  }) : (0, WI.postJsonWithMetricsCookiesAndJsonResponse)(`${pI.gsUrl}/code/collab-push`, VI.l["collab-push"].toBuffer({
                    gameNameWithVariation: pI.gameNameWithVariation,
                    lobbyName: pI.lobbyName,
                    docKey: EI,
                    version: iI,
                    updates: mI
                  }), {
                    retries: 0
                  }).catch((II => {
                    console.error("[CodeCollab] HTTP push failed", II)
                  }))
                }
                pull() {
                  if (this.destroyed) return;
                  if (this.pulling) return void(this.pullPending = !0);
                  this.pulling = !0, this.pullPending = !1;
                  const II = (0, CI.g)(this.view.state);
                  (0, WI.postJsonWithMetricsCookiesAndJsonResponse)(`${pI.gsUrl}/code/collab-pull`, VI.l["collab-pull"].toBuffer({
                    gameNameWithVariation: pI.gameNameWithVariation,
                    lobbyName: pI.lobbyName,
                    docKey: EI,
                    fromVersion: II
                  }), {
                    retries: 1
                  }).then((II => {
                    this.destroyed || (II.fullDoc ? bI.p.Mx("codeCollabRejoin", {
                      docKey: EI,
                      doc: II.fullDoc,
                      version: II.version
                    }) : this.applyUpdates(II.updates))
                  })).catch((II => {
                    console.error("[CodeCollab] Pull failed", II)
                  })).finally((() => {
                    this.pulling = !1, this.pullPending && this.pull()
                  }))
                }
                sendCursor() {
                  const II = Date.now();
                  if (II - this.lastCursorSent < oI) return void(this.cursorTimeout || (this.cursorTimeout = setTimeout((() => {
                    this.cursorTimeout = null, this.sendCursor()
                  }), oI)));
                  this.lastCursorSent = II;
                  const JI = this.view.state.selection.main;
                  AI.gameBridge.send("sendCodeCollab", {
                    yp: ZI.e.Cursor,
                    cp: EI,
                    Wp: JI.anchor,
                    Gp: JI.head
                  })
                }
                destroy() {
                  this.destroyed = !0, bI.p.unsubscribe(this.subToken), bI.p.unsubscribe(this.runToken), this.clearPushState(), this.cursorTimeout && clearTimeout(this.cursorTimeout)
                }
              });
            return [(0, CI.d)({
              startVersion: II,
              clientID: JI
            }), gI]
          }(kJ, eJ, MI.docKey, MI.httpConfig, (II => {
            var JI;
            null === (JI = DJ.current) || void 0 === JI || JI.call(DJ, II)
          }), kI));
          const II = function(II, JI) {
            const iI = (0, ZI.B)(II);
            return {
              extensions: [QI],
              connect(II) {
                if (JI) {
                  const iI = JI.map((II => dI.of({
                    playerId: II.playerId,
                    playerName: II.playerName,
                    colour: II.colour,
                    anchor: II.anchor,
                    head: II.head,
                    lastMoved: Date.now()
                  })));
                  iI.length > 0 && II.dispatch({
                    effects: iI
                  })
                }
                const pI = bI.p.subscribe("codeCollab", (JI => {
                    if (JI.docKey === iI)
                      if (JI.type === ZI.i.RemoteCursor) II.dispatch({
                        effects: dI.of({
                          playerId: JI.playerId,
                          playerName: JI.playerName,
                          colour: JI.colour,
                          anchor: JI.anchor,
                          head: JI.head,
                          lastMoved: Date.now()
                        })
                      });
                      else if (JI.type === ZI.i.Presence) {
                      const iI = JSON.parse(JI.peers),
                        pI = new Set(iI.map((II => II.playerId))),
                        rI = II.state.field(QI),
                        mI = [];
                      for (const [II] of rI.cursors) pI.has(II) || mI.push(aI.of(II));
                      mI.length > 0 && II.dispatch({
                        effects: mI
                      })
                    }
                  })),
                  rI = setInterval((() => {
                    II.dom.isConnected ? II.dispatch({
                      effects: OI.of(Date.now())
                    }) : clearInterval(rI)
                  }), TI);
                return () => {
                  bI.p.unsubscribe(pI), clearInterval(rI)
                }
              }
            }
          }(MI.docKey, MI.existingCursors);
          gI.push(...II.extensions), KJ.current = II.connect
        } else KJ.current = null;
        return gI
      }), [JI, uJ, YI, kJ, eJ, WJ, zI, IJ, JJ, kI, EJ, gJ, CJ, FJ, AJ, MJ]);
      if (!uJ || !UI && !IJ) return (0, ti.jsx)("div", {
        className: "CodeEditorContent",
        children: (0, ti.jsx)(HI.d, {})
      });
      const sJ = IJ ? `plugin-${IJ}-${null!==JJ&&void 0!==JJ?JJ:"index.ts"}` : UI ? `collab-${UI.clientID}` : `local-${JI}`;
      return (0, ti.jsx)(mI.i, {
        value: IJ ? null !== iJ && void 0 !== iJ ? iJ : "" : iI,
        onChange: gI,
        extensions: oJ,
        className: "CodeEditorContent",
        theme: RI ? lJ : "dark",
        editable: kI && !IJ,
        basicSetup: rp,
        onCreateEditor: II => {
          var JI;
          LJ.current = II, hJ.current = null !== (JI = null === UI || void 0 === UI ? void 0 : UI.clientID) && void 0 !== JI ? JI : null, jJ(II), ZJ.current && ZJ.current(), KJ.current && (ZJ.current = KJ.current(II))
        }
      }, sJ)
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);