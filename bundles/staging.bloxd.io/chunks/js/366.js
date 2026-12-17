export const id = 366;
export const ids = [366];
export const modules = {
  55741: (UU, jU, eU) => {
    eU.r(jU), eU.d(jU, {
      default: () => nn
    });
    var nU = eU(55746),
      FU = eU(55796),
      OU = eU(55800),
      pU = eU(70),
      KU = eU(91),
      TU = eU(55814),
      wU = eU(55821),
      qU = eU(7931),
      uU = eU(55825),
      AU = eU(2648),
      lU = eU(55833),
      JU = eU(55847),
      WU = eU.n(JU),
      aU = eU(55806),
      zU = eU(55812),
      fU = eU(1985),
      tU = eU(42601),
      HU = eU(811),
      DU = eU(4335),
      RU = eU(41751),
      LU = eU(1970),
      SU = eU(783),
      cU = eU(1580),
      NU = eU(55891),
      XU = eU(55755),
      oU = eU(55757),
      EU = eU(2690),
      BU = eU(3536),
      ZU = eU(22),
      rU = eU(1475),
      YU = eU(42692);
    const IU = 1e4,
      GU = 250,
      hU = 250;
    var VU = eU(55778);
    const yU = 50,
      iU = 100;
    const gU = 2e3,
      QU = XU.A.define(),
      CU = XU.A.define(),
      mU = XU.A.define();
    class kU extends oU.m {
      constructor(UU, jU, eU) {
        super(), this.colour = UU, this.playerName = jU, this.showName = eU
      }
      toDOM() {
        const UU = document.createElement("span");
        UU.className = "cm-remote-cursor-wrapper", UU.style.borderLeftColor = this.colour;
        const jU = document.createElement("span");
        if (jU.className = "cm-remote-cursor", jU.style.borderLeftColor = this.colour, UU.appendChild(jU), this.showName) {
          const jU = document.createElement("span");
          jU.className = "cm-remote-cursor-name", jU.style.backgroundColor = this.colour, jU.textContent = this.playerName, UU.appendChild(jU)
        }
        return UU
      }
      eq(UU) {
        return this.colour === UU.colour && this.playerName === UU.playerName && this.showName === UU.showName
      }
      get estimatedHeight() {
        return -1
      }
      ignoreEvent() {
        return !0
      }
    }

    function sU(UU, jU) {
      const eU = [],
        nU = [];
      for (const [, pU] of UU) {
        const UU = jU - pU.lastMoved < gU;
        if (eU.push({
            pos: pU.head,
            decoration: oU.c.widget({
              widget: new kU(pU.colour, pU.playerName, UU),
              side: 1
            })
          }), pU.anchor !== pU.head) {
          const UU = Math.min(pU.anchor, pU.head),
            jU = Math.max(pU.anchor, pU.head);
          nU.push({
            from: UU,
            to: jU,
            decoration: oU.c.mark({
              class: "cm-remote-selection",
              attributes: {
                style: `background-color: ${pU.colour}33`
              }
            })
          })
        }
      }
      const FU = new XU.w,
        OU = [];
      for (const pU of eU) OU.push({
        bias: 1,
        deco: pU.decoration,
        from: pU.pos,
        to: pU.pos
      });
      for (const pU of nU) OU.push({
        bias: 0,
        deco: pU.decoration,
        from: pU.from,
        to: pU.to
      });
      OU.sort(((UU, jU) => UU.from - jU.from || UU.deco.startSide - jU.deco.startSide || UU.bias - jU.bias));
      for (const pU of OU) FU.add(pU.from, pU.to, pU.deco);
      return FU.finish()
    }
    const bU = XU.B.define({
      create: () => ({
        cursors: new Map,
        ZF: oU.c.none
      }),
      update(UU, jU) {
        let eU = UU.cursors,
          nU = !1;
        if (jU.docChanged) {
          const UU = new Map;
          for (const [nU, FU] of eU) UU.set(nU, {
            ...FU,
            anchor: jU.changes.mapPos(FU.anchor, 1),
            head: jU.changes.mapPos(FU.head, 1)
          });
          eU = UU, nU = !0
        }
        for (const FU of jU.effects)
          if (FU.is(QU)) {
            if (!Number.isInteger(FU.value.anchor) || !Number.isInteger(FU.value.head)) {
              console.warn(`Code Editor: ignored player ${FU.value.playerId}'s cursor at ${FU.value.anchor}-${FU.value.head}`);
              continue
            }
            const OU = jU.state.doc.length,
              pU = {
                ...FU.value,
                anchor: Math.min(FU.value.anchor, OU),
                head: Math.min(FU.value.head, OU)
              };
            eU === UU.cursors && (eU = new Map(eU)), eU.set(pU.playerId, pU), nU = !0
          } else FU.is(CU) ? eU.has(FU.value) && (eU === UU.cursors && (eU = new Map(eU)), eU.delete(FU.value), nU = !0) : FU.is(mU) && (nU = !0);
        return nU ? {
          cursors: eU,
          ZF: sU(eU, Date.now())
        } : UU
      },
      provide: UU => oU.i.ZF.from(UU, (UU => UU.ZF))
    });
    const MU = XU.A.define(),
      xU = oU.c.mark({
        class: "CodeInsertFlash"
      }),
      vU = XU.B.define({
        create: () => oU.c.none,
        update(UU, jU) {
          let eU = UU.map(jU.changes);
          for (const nU of jU.effects) nU.is(MU) && (eU = nU.value ? oU.c.set(xU.range(nU.value.from, nU.value.to)) : oU.c.none);
          return eU
        },
        provide: UU => oU.i.ZF.from(UU)
      }),
      PU = XU.B.define({
        create: () => !1,
        update: (UU, jU) => UU || void 0 !== jU.annotation(XU.H.userEvent) && !jU.annotation(XU.H.remote)
      }),
      dU = [vU, PU];

    function Uj(UU) {
      return UU.field(PU)
    }
    const jj = XU.A.define(),
      ej = ["CodeLineFlash", "CodeLineFlashAgain"].map((UU => oU.c.line({
        class: "CodeLineFlash",
        attributes: {
          style: `animation: ${UU} 1500ms ease-out`
        }
      }))),
      nj = [XU.B.define({
        create: () => oU.c.none,
        update(UU, jU) {
          let eU = UU.map(jU.changes);
          for (const nU of jU.effects)
            if (nU.is(jj)) {
              const UU = ej[eU.iter().value === ej[0] ? 1 : 0];
              eU = null === nU.value ? oU.c.none : oU.c.set(UU.range(nU.value))
            } return eU
        },
        provide: UU => oU.i.ZF.from(UU)
      }), oU.k.fromClass(class {
        constructor(UU) {
          this.view = UU, this.timer = void 0
        }
        update(UU) {
          UU.transactions.some((UU => UU.effects.some((UU => UU.is(jj) && null !== UU.value)))) && (window.clearTimeout(this.timer), this.timer = window.setTimeout((() => {
            this.view.dispatch({
              effects: jj.of(null)
            })
          }), 1500))
        }
        destroy() {
          window.clearTimeout(this.timer)
        }
      })],
      Fj = 3e4;

    function Oj(UU, jU) {
      const eU = (0, pU.useRef)(null);
      (0, pU.useEffect)((() => {
        var UU;
        (null === (UU = eU.current) || void 0 === UU ? void 0 : UU.path) !== jU && (eU.current = null)
      }), [jU]);
      const nU = UU => {
        var nU;
        const FU = eU.current;
        if (null === UU || void 0 === UU || !UU.dom.isConnected || !FU || FU.path !== jU) return;
        eU.current = null;
        const {
          Wu: pU
        } = FU;
        if (pU && null !== pU.text && performance.now() - pU.at < Fj) {
          const jU = function(UU, jU) {
            if (UU === jU) return null;
            const eU = Math.min(UU.length, jU.length);
            let nU = 0;
            for (; nU < eU && UU[nU] === jU[nU];) nU++;
            let FU = 0;
            for (; FU < eU - nU && UU[UU.length - 1 - FU] === jU[jU.length - 1 - FU];) FU++;
            return {
              from: nU,
              to: UU.length - FU,
              insert: jU.slice(nU, jU.length - FU)
            }
          }(UU.state.doc.toString(), pU.text);
          null !== jU && UU.dispatch({
            changes: jU,
            userEvent: pU.placed ? "input" : void 0
          })
        }
        const {
          doc: KU
        } = UU.state, TU = KU.line(Math.min(Math.max(FU.line, 1), KU.lines)), wU = TU.from + Math.min(null !== (nU = FU.column) && void 0 !== nU ? nU : 0, TU.length), qU = [OU.d.scrollIntoView(wU, {
          y: "center"
        }), ...pU ? [] : [jj.of(TU.from)]];
        UU.dispatch({
          selection: {
            anchor: wU
          },
          effects: qU,
          userEvent: null !== pU && void 0 !== pU && pU.placed ? "select" : void 0
        }), !1 !== (null === pU || void 0 === pU ? void 0 : pU.focused) && UU.focus()
      };
      return (0, LU.f)("CodeEditorGoToLine", (jU => {
        eU.current = jU, nU(UU.current)
      })), (0, LU.f)("CodeEditorKeepEdits", (() => {
        const nU = UU.current;
        if (null === nU || !nU.dom.isConnected || null === jU) return;
        const {
          doc: FU,
          selection: OU
        } = nU.state, {
          head: pU
        } = OU.main, KU = FU.lineAt(pU), TU = {
          text: (0, NU.e)(nU.state).length > 0 ? FU.toString() : null,
          at: performance.now(),
          focused: nU.hasFocus,
          placed: Uj(nU.state)
        };
        eU.current = {
          path: jU,
          line: KU.number,
          column: pU - KU.from,
          Wu: TU
        }
      })), UU => {
        var FU;
        const OU = eU.current;
        !1 === (null === OU || void 0 === OU || null === (FU = OU.Wu) || void 0 === FU ? void 0 : FU.focused) && OU.path === jU || UU.focus(), nU(UU)
      }
    }
    var pj = eU(5479),
      Kj = eU(1527);

    function Tj(UU, jU) {
      const {
        t: eU
      } = (0, Kj.P)();
      (0, LU.f)("CodeEditorInsertText", (nU => {
        let {
          text: FU,
          focus: OU
        } = nU;
        const pU = UU.current,
          KU = null !== pU && void 0 !== pU && pU.dom.isConnected ? function(UU, jU) {
            if (!Uj(UU)) return null;
            const {
              from: eU,
              to: nU
            } = UU.selection.main, FU = eU + jU.length;
            return {
              changes: {
                from: eU,
                to: nU,
                insert: jU
              },
              selection: {
                anchor: FU
              },
              effects: [oU.i.scrollIntoView(FU, {
                y: "center"
              }), MU.of({
                from: eU,
                to: FU
              })],
              userEvent: "input"
            }
          }(pU.state, FU) : null;
        null !== pU && null !== KU ? (pU.dispatch(KU), OU && pU.focus(), setTimeout((() => {
          pU.dom.isConnected && pU.dispatch({
            effects: MU.of(null)
          })
        }), 1500)) : (0, pj.i)(FU).then((() => {
          jU({
            message: eU("codeEditorWorld:pickCopied", {
              coords: FU
            }),
            type: "success"
          })
        }), (UU => {
          console.error("Pick could not copy the coordinates", UU), jU({
            message: eU("codeEditorWorld:pickPlaceCursor", {
              coords: FU
            }),
            type: "warning"
          })
        }))
      }))
    }
    var wj = eU(42684);

    function qj(UU, jU) {
      var eU;
      if ("ExportDeclaration" === UU.name) {
        var nU;
        const eU = null !== (nU = UU.getChild("FunctionDeclaration")) && void 0 !== nU ? nU : UU.getChild("VariableDeclaration");
        return eU ? qj(eU, jU) : []
      }
      if ("FunctionDeclaration" === UU.name || "VariableDeclaration" === UU.name) return UU.getChildren("VariableDefinition");
      const FU = "ExpressionStatement" === UU.name ? null === (eU = UU.getChild("AssignmentExpression")) || void 0 === eU ? void 0 : eU.firstChild : null;
      return "VariableName" === (null === FU || void 0 === FU ? void 0 : FU.name) ? [FU] : "MemberExpression" === (null === FU || void 0 === FU ? void 0 : FU.name) && "globalThis." === jU(FU.from, FU.from + 11) && FU.lastChild ? [FU.lastChild] : []
    }
    var uj = eU(42588);
    const Aj = 3e3;

    function lj(UU) {
      return UU >= 10 ? 5 * Math.round(UU / 5) : Math.max(1, Math.round(UU))
    }

    function Jj(UU) {
      return UU < 10 ? Math.round(10 * UU) / 10 : UU < 1e3 ? Math.round(UU) : 100 * Math.round(UU / 100)
    }

    function Wj(UU) {
      const jU = Math.floor(UU / 1e3);
      return jU < 60 ? {
        unit: "s",
        count: jU
      } : {
        unit: "min",
        count: Math.floor(jU / 60)
      }
    }
    var aj = eU(9779),
      zj = eU(1586);

    function fj(UU, jU) {
      return (0, Kj.H)(zj.h.get().getCurrentLanguageCode(), UU, jU)
    }

    function tj() {
      return zj.h.get().getCurrentLanguageCode() === zj.e.ENGLISH ? aj.k : new Map
    }

    function Hj(UU, jU) {
      let {
        agoMs: eU
      } = UU;
      if (null === eU || eU < 1e3) return jU("codeEditorWhatRan:justNow");
      const {
        unit: nU,
        count: FU
      } = Wj(eU);
      return jU("s" === nU ? "codeEditorWhatRan:secondsAgo" : "codeEditorWhatRan:minutesAgo", {
        count: String(FU)
      })
    }

    function Dj(UU, jU) {
      let {
        errors: eU
      } = UU;
      return 1 === eU ? jU("codeEditorConsole:activityErrorsOne") : jU("codeEditorConsole:activityErrors", {
        count: String(eU)
      })
    }

    function Rj(UU, jU) {
      let {
        ms: eU
      } = UU;
      const nU = Jj(eU);
      return nU < 1e3 ? jU("codeEditorWhatRan:msTotal", {
        ms: String(nU)
      }) : jU("codeEditorWhatRan:secondsTotal", {
        seconds: (nU / 1e3).toFixed(1)
      })
    }

    function Lj(UU, jU) {
      let eU;
      return "waiting" === UU.state ? jU("codeEditorWhatRan:notYet") : (eU = "running" === UU.state ? jU("codeEditorWhatRan:running", {
        count: String(lj(UU.perSecond))
      }) : 1 === UU.runs ? jU("codeEditorWhatRan:ranOnce", {
        ago: Hj(UU, jU)
      }) : jU("codeEditorWhatRan:ranTimes", {
        count: String(UU.runs),
        ago: Hj(UU, jU)
      }), eU = jU("codeEditorWhatRan:withTotal", {
        label: eU,
        total: Rj(UU, jU)
      }), UU.errors > 0 ? jU("codeEditorWhatRan:withErrors", {
        label: eU,
        errors: Dj(UU, jU)
      }) : eU)
    }

    function Sj(UU, jU, eU) {
      const nU = eU.get(UU);
      return void 0 === nU ? jU("codeEditorWhatRan:waitsForUnknown") : jU("codeEditorWhatRan:waitsFor", {
        when: nU
      })
    }
    const cj = 1e3,
      Nj = 3e3,
      Xj = XU.A.define(),
      oj = XU.B.define({
        create: () => null,
        update(UU, jU) {
          for (const eU of jU.effects) eU.is(Xj) && (UU = eU.value);
          return UU
        }
      });

    function Ej(UU) {
      var jU;
      return JSON.stringify(null !== (jU = null === UU || void 0 === UU ? void 0 : UU.map((UU => {
        let {
          callback: jU,
          state: eU,
          runs: nU,
          errors: FU,
          ms: OU,
          fresh: pU,
          perSecond: KU,
          agoMs: TU
        } = UU;
        return [jU, eU, nU, FU, Jj(OU), pU, lj(KU), null === TU ? null : Wj(TU)]
      }))) && void 0 !== jU ? jU : null)
    }

    function Bj(UU) {
      var jU;
      let {
        source: eU,
        now: nU
      } = UU;
      const {
        activity: FU,
        runs: OU
      } = eU.getState();
      return null === FU || "notStarted" === (null === (jU = (0, wj.i)(OU)) || void 0 === jU ? void 0 : jU.verdict) ? null : function(UU, jU) {
        const eU = Math.max(1, UU.windowMs / 1e3);
        return UU.callbacks.filter((UU => {
          let {
            callback: jU
          } = UU;
          return jU !== uj.j
        })).map((UU => {
          let {
            callback: nU,
            runs: FU,
            recentRuns: OU,
            errors: pU,
            ms: KU,
            lastRanAt: TU
          } = UU;
          const wU = null === TU ? null : Math.max(0, jU - TU),
            qU = OU / eU;
          let uU = "waiting";
          return null !== wU && (uU = qU > 1 ? "running" : "ran"), {
            callback: nU,
            state: uU,
            runs: FU,
            errors: pU,
            ms: KU,
            fresh: null !== wU && wU <= Aj,
            perSecond: qU,
            agoMs: wU
          }
        }))
      }(FU, nU())
    }

    function Zj(UU) {
      return oU.k.fromClass(class {
        constructor(jU) {
          this.view = jU, this.shown = void 0, this.clearedAt = null, this.unsubscribe = void 0, this.clock = void 0, this.shown = Ej(jU.state.field(oj)), this.unsubscribe = UU.source.subscribe((() => {
            this.refresh()
          })), this.clock = window.setInterval((() => {
            this.refresh()
          }), cj)
        }
        refresh() {
          let jU = Bj(UU);
          const eU = this.view.state.field(oj);
          null === jU && null !== eU ? (this.clearedAt ??= UU.now(), UU.now() - this.clearedAt < Nj && (jU = eU)) : this.clearedAt = null;
          const nU = Ej(jU);
          nU !== this.shown && (this.shown = nU, this.view.dispatch({
            effects: Xj.of(jU)
          }))
        }
        destroy() {
          this.unsubscribe(), window.clearInterval(this.clock)
        }
      })
    }
    class rj extends oU.m {
      constructor(UU, jU) {
        super(), this.text = UU, this.className = jU
      }
      eq(UU) {
        return UU.text === this.text && UU.className === this.className
      }
      toDOM() {
        const UU = document.createElement("span");
        return UU.className = this.className, UU.textContent = this.text, UU
      }
    }
    class Yj extends oU.m {
      constructor(UU, jU) {
        super(), this.title = UU, this.text = jU
      }
      eq(UU) {
        return UU.title === this.title && UU.text === this.text
      }
      toDOM() {
        const UU = document.createElement("div");
        UU.className = "WhatRanWaitingBox";
        const jU = document.createElement("strong");
        return jU.textContent = this.title, UU.append(jU, ` ${this.text}`), UU
      }
    }

    function Ij(UU) {
      let {
        state: jU,
        fresh: eU,
        errors: nU
      } = UU;
      return `WhatRan-${jU}${eU?" WhatRanFresh":""}${nU>0?" WhatRanErrors":""}`
    }

    function Gj(UU, jU) {
      let {
        translate: eU,
        plainWords: nU
      } = jU;
      const FU = UU.field(oj);
      if (null === FU) return oU.c.none;
      const OU = new Map(FU.map((UU => [UU.callback, UU]))),
        pU = (jU, eU) => UU.sliceDoc(jU, eU),
        KU = nU(),
        TU = [];
      for (const {
          callback: wU,
          from: qU,
          to: uU
        }
        of
        function(UU, jU, eU) {
          const nU = new Map;
          for (let FU = UU.topNode.firstChild; null !== FU; FU = FU.nextSibling)
            for (const UU of qj(FU, jU)) {
              const OU = jU(UU.from, UU.to);
              eU.has(OU) && (nU.delete(OU), nU.set(OU, {
                callback: OU,
                from: FU.from,
                to: FU.to
              }))
            }
          return [...nU.values()]
        }((0, VU.fb)(UU), pU, new Set(OU.keys()))) {
        const jU = OU.get(wU),
          nU = Ij(jU),
          FU = oU.c.line({
            class: `WhatRanLine ${nU}`
          }),
          pU = UU.doc.lineAt(qU),
          AU = UU.doc.lineAt(uU);
        for (let eU = pU.number; eU <= AU.number; eU++) TU.push(FU.range(UU.doc.line(eU).from));
        const lU = new rj(Lj(jU, eU), `WhatRanLabel ${nU}`);
        if (TU.push(oU.c.widget({
            widget: lU,
            side: 1
          }).range(pU.to)), "waiting" === jU.state) {
          const UU = new Yj(eU("codeEditorWhatRan:waitingTitle"), Sj(wU, eU, KU));
          TU.push(oU.c.widget({
            widget: UU,
            block: !0,
            side: 2
          }).range(pU.to))
        }
      }
      return oU.c.set(TU, !0)
    }

    function hj(UU) {
      return XU.B.define({
        create: jU => Gj(jU, UU),
        update: (jU, eU) => eU.state.field(oj) !== eU.startState.field(oj, !1) || eU.docChanged || (0, VU.fb)(eU.state) !== (0, VU.fb)(eU.startState) ? Gj(eU.state, UU) : jU,
        provide: UU => oU.i.ZF.from(UU)
      })
    }
    var Vj = eU(55790);
    const yj = "#e45649",
      ij = "#383a42",
      gj = "#696c77",
      Qj = "#986801",
      Cj = "#e5e5e6",
      mj = "#fafafa",
      kj = "#eaeaeb",
      sj = "#526fff",
      bj = oU.i.theme({
        "&": {
          color: ij,
          backgroundColor: mj
        },
        ".cm-content": {
          caretColor: sj
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: sj
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: "#d7d8de"
        },
        ".cm-panels": {
          backgroundColor: "#f0f0f1",
          color: ij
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
          backgroundColor: mj,
          color: gj,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: Cj
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#555"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: kj
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: kj,
          borderBottomColor: kj
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: Cj,
            color: ij
          }
        }
      }, {
        dark: !1
      }),
      Mj = VU.d.define([{
        tag: Vj.h.keyword,
        color: "#a626a4"
      }, {
        tag: [Vj.h.name, Vj.h.deleted, Vj.h.character, Vj.h.propertyName, Vj.h.macroName],
        color: yj
      }, {
        tag: [Vj.h.function(Vj.h.variableName), Vj.h.labelName],
        color: "#4078f2"
      }, {
        tag: [Vj.h.color, Vj.h.constant(Vj.h.name), Vj.h.standard(Vj.h.name)],
        color: Qj
      }, {
        tag: [Vj.h.definition(Vj.h.name), Vj.h.separator],
        color: ij
      }, {
        tag: [Vj.h.typeName, Vj.h.className, Vj.h.number, Vj.h.changed, Vj.h.annotation, Vj.h.modifier, Vj.h.self, Vj.h.namespace],
        color: "#c18401"
      }, {
        tag: [Vj.h.operator, Vj.h.operatorKeyword, Vj.h.url, Vj.h.escape, Vj.h.regexp, Vj.h.link, Vj.h.special(Vj.h.string)],
        color: "#0184bc"
      }, {
        tag: [Vj.h.meta, Vj.h.comment],
        color: gj
      }, {
        tag: Vj.h.strong,
        fontWeight: "bold"
      }, {
        tag: Vj.h.emphasis,
        fontStyle: "italic"
      }, {
        tag: Vj.h.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: Vj.h.link,
        color: gj,
        textDecoration: "underline"
      }, {
        tag: Vj.h.heading,
        fontWeight: "bold",
        color: yj
      }, {
        tag: [Vj.h.atom, Vj.h.bool, Vj.h.special(Vj.h.variableName)],
        color: Qj
      }, {
        tag: [Vj.h.processingInstruction, Vj.h.string, Vj.h.inserted],
        color: "#50a14f"
      }, {
        tag: Vj.h.invalid,
        color: "#000000"
      }]),
      xj = [bj, (0, VU.ab)(Mj)];
    var vj = eU(42713),
      Pj = eU(55894);
    const dj = OU.j.define(),
      Ue = OU.k.define({
        create: () => !1,
        update(UU, jU) {
          for (const eU of jU.effects) eU.is(dj) && (UU = eU.value);
          return UU
        }
      }),
      je = [{
        action: "explain",
        label: "Explain this"
      }, {
        action: "fix",
        label: "Fix this"
      }, {
        action: "change",
        label: "Change this\u2026"
      }];

    function ee(UU, jU) {
      return [Ue, OU.l.fromClass(class {
        constructor(UU) {
          this.view = UU, this.onDown = UU => {
            const jU = UU.target instanceof Element && null !== UU.target.closest(".cm-tooltip");
            0 !== UU.button || jU || this.view.state.field(Ue) || this.view.dispatch({
              effects: dj.of(!0)
            })
          }, this.onUp = () => {
            this.view.state.field(Ue) && this.view.dispatch({
              effects: dj.of(!1)
            })
          }, UU.dom.addEventListener("mousedown", this.onDown), document.addEventListener("mouseup", this.onUp), window.addEventListener("blur", this.onUp)
        }
        destroy() {
          this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
        }
      }), OU.w.compute(["selection", Ue], (eU => function(UU, jU, eU) {
        const nU = UU.selection.main;
        return nU.empty || UU.field(Ue) || UU.sliceDoc(nU.from, nU.to).trim().length < 2 ? null : {
          pos: nU.from,
          above: !0,
          create: UU => {
            const nU = document.createElement("div");
            nU.className = "CodeSelectionActions", nU.setAttribute("role", "toolbar"), nU.setAttribute("aria-label", "AI Helper: picked code");
            for (const {
                action: FU,
                label: OU
              }
              of je) {
              if (!eU && "explain" !== FU) continue;
              const pU = document.createElement("button");
              pU.type = "button", pU.textContent = OU, "change" !== FU && (pU.title = Pj.c, pU.dataset.asksAi = "true"), pU.addEventListener("mousedown", (UU => {
                UU.preventDefault()
              })), pU.addEventListener("click", (() => {
                const eU = UU.state.selection.main;
                if (eU.empty) return;
                const nU = {
                  action: FU,
                  path: jU,
                  fromLine: UU.state.doc.lineAt(eU.from).number,
                  toLine: UU.state.doc.lineAt(eU.to > eU.from && UU.state.doc.lineAt(eU.to).from === eU.to ? eU.to - 1 : eU.to).number,
                  text: UU.state.sliceDoc(eU.from, eU.to)
                };
                ZU.m.Au("WorldCodeAiSelection", nU), UU.dispatch({
                  selection: {
                    anchor: eU.to
                  }
                })
              })), nU.appendChild(pU)
            }
            return {
              dom: nU
            }
          }
        }
      }(eU, UU, jU)))]
    }
    var ne = eU(42677);
    const Fe = /(?:api|console)\s*\.\s*log\s*\(\s*/y,
      Oe = {
        n: "\n",
        t: "\t",
        r: "\r"
      };

    function pe(UU, jU) {
      const eU = UU[jU];
      let nU = "",
        FU = !1,
        OU = jU + 1;
      for (; OU < UU.length && UU[OU] !== eU && ("`" === eU || "\n" !== UU[OU]);)
        if ("\\" !== UU[OU]) "`" === eU && "$" === UU[OU] && "{" === UU[OU + 1] && (FU = !0), FU || (nU += UU[OU]), OU++;
        else {
          var pU;
          const jU = null !== (pU = UU[OU + 1]) && void 0 !== pU ? pU : "";
          var KU;
          FU || (nU += null !== (KU = Oe[jU]) && void 0 !== KU ? KU : jU), OU += 2
        } return {
        end: OU + 1,
        text: nU,
        dynamic: FU
      }
    }

    function Ke(UU) {
      const jU = [],
        eU = new Map,
        nU = [];
      let FU = 1,
        OU = 0;
      for (; OU < UU.length;) {
        const KU = UU[OU];
        if ("\n" === KU) FU++, OU++;
        else if ("/" === KU && "/" === UU[OU + 1]) OU = UU.indexOf("\n", OU), OU = -1 === OU ? UU.length : OU;
        else if ("/" === KU && "*" === UU[OU + 1]) {
          const jU = UU.indexOf("*/", OU + 2),
            eU = -1 === jU ? UU.length : jU + 2;
          FU += UU.slice(OU, eU).split("\n").length - 1, OU = eU
        } else if ("'" === KU || '"' === KU || "`" === KU) {
          const {
            end: jU
          } = pe(UU, OU);
          FU += UU.slice(OU, jU).split("\n").length - 1, OU = jU
        } else if ("{" === KU) nU.push(OU++);
        else if ("}" === KU) {
          const UU = nU.pop();
          void 0 !== UU && eU.set(UU, OU), OU++
        } else {
          var pU;
          Fe.lastIndex = OU;
          if (!(/[\w$.]/.test(null !== (pU = UU[OU - 1]) && void 0 !== pU ? pU : "") ? null : Fe.exec(UU))) {
            OU++;
            continue
          }
          const eU = Fe.lastIndex,
            nU = UU[eU],
            KU = "'" === nU || '"' === nU || "`" === nU ? pe(UU, eU).text : "";
          jU.push({
            pos: OU,
            line: FU,
            literal: "" === KU ? null : KU
          }), OU = eU
        }
      }
      return {
        code: UU,
        logCalls: jU,
        closingBrace: eU
      }
    }

    function Te(UU, jU) {
      const eU = new RegExp(`^[ \\t]*(?:export[ \\t]+)?(?:(?:const|let|var|function)[ \\t]+|globalThis[ \\t]*\\.[ \\t]*)?${nU=jU,nU.replace(/[$.*+?^()[\]{}|\\]/g,"\\$&")}[ \\t]*(?:=(?!=)|\\()`, "gm");
      var nU;
      const FU = [...UU.matchAll(eU)];
      if (1 !== FU.length) return;
      const {
        index: OU
      } = FU[0];
      return {
        line: UU.slice(0, OU).split("\n").length,
        index: OU,
        end: OU + FU[0][0].length
      }
    }

    function we(UU, jU) {
      var eU;
      return null === (eU = Te(UU, jU)) || void 0 === eU ? void 0 : eU.line
    }

    function qe(UU, jU) {
      const eU = Te(UU.code, jU);
      if (!eU) return;
      const nU = UU.code.indexOf("\n", UU.code.indexOf("\n", eU.end) + 1),
        FU = -1 === nU ? UU.code.length : nU;
      for (const [OU, pU] of UU.closingBrace)
        if (OU >= eU.end && OU < FU) return {
          from: OU,
          to: pU
        }
    }

    function ue(UU, jU, eU, nU) {
      const FU = new Map;
      for (const pU of new Set([...nU, eU])) {
        const jU = qe(UU, pU);
        jU && FU.set(pU, jU)
      }
      if (eU !== uj.j && !FU.has(eU)) return;
      const OU = UU.logCalls.filter((UU => {
        if (null !== UU.literal && !jU.startsWith(`"${UU.literal}`)) return !1;
        for (const [jU, nU] of FU)
          if (jU !== eU && UU.pos > nU.from && UU.pos < nU.to) return !1;
        return !0
      }));
      return 1 === OU.length ? OU[0].line : void 0
    }

    function Ae(UU) {
      var jU;
      const eU = UU.runs.at(-1);
      return "pending" === (null === eU || void 0 === eU ? void 0 : eU.verdict) ? null : null !== (jU = null === eU || void 0 === eU ? void 0 : eU.id) && void 0 !== jU ? jU : 0
    }

    function le(UU, jU) {
      return "notStarted" === UU.kind || "notStarted" !== (null === jU || void 0 === jU ? void 0 : jU.verdict) && ("error" === UU.kind || "log" === UU.kind)
    }

    function Je(UU, jU, eU) {
      const nU = (0, uj.n)(UU.kind);
      return {
        line: jU,
        kind: nU ? "error" : "log",
        anchor: eU,
        ...void 0 !== UU.callback ? {
          callback: UU.callback
        } : {},
        text: nU ? (0, ne.b)(UU.text).text : UU.text,
        raw: UU.text,
        count: UU.count,
        lastAt: UU.lastAt,
        emptyValue: nU && /\b(?:undefined|null)\b/.test(UU.text),
        entryIds: [UU.id]
      }
    }

    function We(UU) {
      return ("error" === UU.kind ? 2 : 0) + ("line" === UU.anchor ? 1 : 0)
    }

    function ae(UU, jU, eU, nU) {
      var FU;
      const OU = UU.runs.at(-1),
        pU = null !== (FU = null === OU || void 0 === OU ? void 0 : OU.callbacks) && void 0 !== FU ? FU : [],
        KU = new Map,
        TU = UU => {
          const jU = KU.get(UU.line);
          KU.set(UU.line, jU ? function(UU, jU) {
            const [eU, nU] = We(jU) > We(UU) || We(jU) === We(UU) && jU.lastAt >= UU.lastAt ? [jU, UU] : [UU, jU];
            return {
              ...eU,
              count: eU.kind === nU.kind ? eU.count + nU.count : eU.count,
              lastAt: Math.max(eU.lastAt, nU.lastAt),
              entryIds: [...eU.entryIds, ...nU.entryIds]
            }
          }(jU, UU) : UU)
        };
      let wU;
      for (const qU of function(UU) {
          const jU = Ae(UU);
          return UU.entries.filter((UU => UU.runId === jU))
        }(UU)) {
        if (!le(qU, OU) || !((0, uj.n)(qU.kind) ? nU.errors : nU.logs)) continue;
        if (qU.location) {
          qU.location.path === jU && TU(Je(qU, qU.location.line, "line"));
          continue
        }
        const UU = qU.codeBlock && jU === vj.e ? uj.j : qU.callback;
        if (void 0 === UU) continue;
        if ("log" === qU.kind) {
          wU ??= Ke(eU);
          const jU = ue(wU, qU.text, UU, pU);
          void 0 !== jU && TU(Je(qU, jU, "line"));
          continue
        }
        const FU = UU === uj.j ? void 0 : we(eU, UU);
        void 0 !== FU && TU(Je(qU, FU, "callback"))
      }
      return [...KU.values()].sort(((UU, jU) => UU.line - jU.line))
    }

    function ze(UU, jU) {
      return (0, Kj.H)(zj.h.get().getCurrentLanguageCode(), `codeEditorConsoleNotes:${UU}`, jU)
    }

    function fe(UU, jU, eU) {
      const nU = document.createElement(UU);
      return nU.className = jU, eU.appendChild(nU), nU
    }
    class te {
      constructor(UU) {
        this.dom = document.createElement("div"), this.title = void 0, this.value = void 0, this.count = void 0, this.where = void 0, this.stale = void 0, this.raw = void 0, this.rawText = void 0, this.dom.className = "cm-codeNotePopover", this.dom.setAttribute("role", "dialog");
        const jU = fe("div", "cm-codeNotePopoverHeader", this.dom);
        this.title = fe("strong", "cm-codeNotePopoverTitle", jU);
        const eU = fe("button", "cm-codeNotePopoverClose", jU);
        eU.type = "button", eU.textContent = "\xd7", eU.setAttribute("aria-label", ze("close")), eU.addEventListener("mousedown", (UU => {
          UU.preventDefault()
        })), eU.addEventListener("click", UU), this.value = fe("pre", "cm-codeNotePopoverValue", this.dom), this.count = fe("div", "cm-codeNotePopoverCount", this.dom), this.where = fe("div", "cm-codeNotePopoverWhere", this.dom), this.stale = fe("div", "cm-codeNotePopoverStale", this.dom), this.stale.textContent = ze("stale"), this.raw = fe("details", "cm-codeNotePopoverRaw", this.dom), fe("summary", "", this.raw).textContent = ze("raw"), this.rawText = fe("pre", "", this.raw)
      }
      show(UU) {
        var jU;
        const eU = "error" === UU.kind;
        this.dom.classList.toggle("cm-codeNotePopoverError", eU), this.title.textContent = eU ? UU.text : ze("logTitle"), this.value.hidden = eU, this.value.textContent = eU ? "" : UU.text, this.count.hidden = UU.count < 2, this.count.textContent = ze(eU ? "happened" : "printed", {
          count: String(UU.count)
        }), this.where.textContent = ze(function(UU) {
          return "log" === UU.kind ? "whereLog" : "callback" === UU.anchor ? "whereCallback" : UU.emptyValue ? "whereEmpty" : "whereLine"
        }(UU), {
          callback: null !== (jU = UU.callback) && void 0 !== jU ? jU : ""
        }), this.stale.hidden = !UU.stale, this.raw.hidden = !eU || UU.raw === UU.text, this.rawText.textContent = UU.raw
      }
    }
    const He = 3,
      De = 250,
      Re = new WeakMap,
      Le = XU.A.define(),
      Se = XU.A.define();

    function ce(UU, jU, eU) {
      return jU.notes.flatMap((nU => {
        const FU = function(UU, jU, eU) {
          if (eU < 1 || eU > UU.lines) return null;
          const {
            from: nU,
            to: FU
          } = UU.line(eU);
          return {
            pos: jU.mapPos(nU, 1),
            stale: !1 !== jU.touchesRange(nU, FU)
          }
        }(jU.ran, jU.changes, nU.line);
        return FU ? [{
          ...nU,
          path: UU,
          lineNow: eU.lineAt(FU.pos).number,
          stale: FU.stale || jU.lostEdits
        }] : []
      }))
    }

    function Ne(UU) {
      return JSON.stringify(UU.map((UU => {
        let {
          line: jU,
          kind: eU,
          anchor: nU,
          count: FU,
          text: OU
        } = UU;
        return [jU, eU, nU, FU, OU]
      })))
    }
    class Xe extends oU.m {
      constructor(UU, jU) {
        super(), this.note = UU, this.toggle = jU
      }
      eq(UU) {
        const [jU, eU] = [this.note, UU.note];
        return jU.line === eU.line && jU.kind === eU.kind && jU.anchor === eU.anchor && jU.text === eU.text && jU.count === eU.count && jU.stale === eU.stale
      }
      toDOM() {
        const {
          note: UU
        } = this, jU = document.createElement("span");
        jU.className = `cm-codeNoteChip cm-codeNote-${UU.kind}`, jU.classList.toggle("cm-codeNoteSomewhere", "callback" === UU.anchor), jU.classList.toggle("cm-codeNoteStale", UU.stale), jU.setAttribute("role", "button"), jU.title = UU.text;
        const eU = document.createElement("span");
        if (eU.className = "cm-codeNoteChipText", eU.textContent = function(UU) {
            return "log" === UU.kind ? UU.text : (0, ne.b)(UU.raw, void 0, !1).text.replace(/^Your code hit an error: /, "")
          }(UU), jU.appendChild(eU), UU.count > 1) {
          const eU = document.createElement("span");
          eU.className = "cm-codeNoteChipCount", eU.textContent = `\xd7${UU.count}`, jU.appendChild(eU)
        }
        return jU.addEventListener("mousedown", (UU => {
          UU.preventDefault()
        })), jU.addEventListener("click", (() => {
          this.toggle(UU.line)
        })), jU
      }
    }
    class oe extends oU.j {
      constructor(UU) {
        super(), this.note = UU
      }
      eq(UU) {
        var jU, eU, nU, FU, OU, pU;
        return (null === (jU = this.note) || void 0 === jU ? void 0 : jU.kind) === (null === (eU = UU.note) || void 0 === eU ? void 0 : eU.kind) && (null === (nU = this.note) || void 0 === nU ? void 0 : nU.anchor) === (null === (FU = UU.note) || void 0 === FU ? void 0 : FU.anchor) && (null === (OU = this.note) || void 0 === OU ? void 0 : OU.stale) === (null === (pU = UU.note) || void 0 === pU ? void 0 : pU.stale)
      }
      toDOM() {
        const UU = document.createElement("span"),
          {
            note: jU
          } = this;
        return UU.className = jU ? `cm-codeNoteDot cm-codeNote-${jU.kind}` : "cm-codeNoteDot", UU.classList.toggle("cm-codeNoteSomewhere", "callback" === (null === jU || void 0 === jU ? void 0 : jU.anchor)), UU.classList.toggle("cm-codeNoteStale", !0 === (null === jU || void 0 === jU ? void 0 : jU.stale)), UU
      }
    }

    function Ee(UU, jU, eU) {
      var nU;
      if (!jU.errors && !jU.logs) return [];
      const FU = null !== (nU = Re.get(eU)) && void 0 !== nU ? nU : new Map;
      Re.set(eU, FU);
      const OU = XU.B.define({
          create(nU) {
            const OU = eU.getState(),
              pU = Ae(OU),
              KU = FU.get(UU),
              TU = {
                ran: nU.doc,
                changes: XU.ChangeSet.empty(nU.doc.length),
                lostEdits: !1
              };
            let wU = TU;
            KU && KU.runKey === pU && (wU = KU.changes.apply(KU.ran).eq(nU.doc) ? KU : {
              ...TU,
              lostEdits: !0
            });
            const qU = null === pU ? [] : ae(OU, UU, wU.ran.toString(), jU),
              uU = {
                runKey: pU,
                ran: wU.ran,
                changes: wU.changes,
                lostEdits: wU.lostEdits,
                notes: qU,
                openLine: null
              };
            return {
              ...uU,
              placed: ce(UU, uU, nU.doc)
            }
          },
          update(jU, eU) {
            let nU = jU;
            eU.docChanged && (nU = {
              ...nU,
              changes: nU.changes.compose(eU.changes)
            });
            for (const UU of eU.effects)
              if (UU.is(Le)) {
                const {
                  runKey: jU,
                  notes: FU
                } = UU.value, OU = jU !== nU.runKey;
                OU && null !== nU.runKey && (nU = {
                  ...nU,
                  ran: eU.state.doc,
                  changes: XU.ChangeSet.empty(eU.state.doc.length),
                  lostEdits: !1
                }), nU = {
                  ...nU,
                  runKey: jU,
                  notes: FU,
                  openLine: OU ? null : nU.openLine
                }
              } else UU.is(Se) && (nU = {
                ...nU,
                openLine: UU.value
              });
            return nU === jU ? jU : {
              ...nU,
              placed: ce(UU, nU, eU.state.doc)
            }
          },
          provide: UU => oU.gb.compute([UU], (jU => {
            const {
              openLine: eU,
              placed: nU
            } = jU.field(UU), FU = nU.find((UU => UU.line === eU));
            return FU ? {
              pos: jU.doc.line(FU.lineNow).to,
              above: !1,
              create: KU(FU.line)
            } : null
          }))
        }),
        pU = new Map;

      function KU(UU) {
        let jU = pU.get(UU);
        return jU || (jU = jU => {
          const eU = new te((() => {
              jU.dispatch({
                effects: Se.of(null)
              })
            })),
            nU = jU => {
              const nU = jU.field(OU).placed.find((jU => jU.line === UU));
              nU && eU.show(nU)
            };
          return nU(jU.state), {
            dom: eU.dom,
            update: UU => {
              nU(UU.state)
            }
          }
        }, pU.set(UU, jU)), jU
      }
      const TU = oU.k.fromClass(class {
        constructor(UU) {
          this.view = UU, this.ZF = void 0, this.timer = null, this.unsubscribe = void 0, this.toggle = UU => {
            const jU = this.view.state.field(OU).openLine;
            this.view.dispatch({
              effects: Se.of(jU === UU ? null : UU)
            })
          }, this.ZF = this.chips(), this.unsubscribe = eU.subscribe((() => {
            this.schedule()
          }))
        }
        update(jU) {
          const eU = jU.state.field(OU);
          (jU.docChanged || jU.viewportChanged || jU.startState.field(OU) !== eU) && (this.ZF = this.chips()), jU.docChanged && this.schedule(), FU.set(UU, eU)
        }
        destroy() {
          var UU;
          window.clearTimeout(null !== (UU = this.timer) && void 0 !== UU ? UU : void 0), this.unsubscribe()
        }
        chips() {
          const {
            state: UU
          } = this.view, jU = [... function(UU, jU, eU) {
            const nU = UU.filter(jU).sort(((UU, jU) => We(jU) - We(UU) || UU.line - jU.line));
            return new Set(nU.slice(0, eU))
          }(UU.field(OU).placed, (jU => {
            const {
              from: eU,
              to: nU
            } = UU.doc.line(jU.lineNow);
            return this.view.zeU.some((UU => UU.from <= nU && UU.to >= eU))
          }), He)].map((jU => oU.c.widget({
            widget: new Xe(jU, this.toggle),
            side: 1
          }).range(UU.doc.line(jU.lineNow).to)));
          return oU.c.set(jU, !0)
        }
        schedule() {
          null === this.timer && (this.timer = window.setTimeout((() => {
            this.timer = null, this.refresh()
          }), De))
        }
        refresh() {
          const nU = eU.getState(),
            FU = Ae(nU),
            pU = this.view.state.field(OU),
            KU = FU !== pU.runKey && null !== pU.runKey ? this.view.state.doc : pU.ran,
            TU = null === FU ? [] : ae(nU, UU, KU.toString(), jU);
          FU === pU.runKey && Ne(TU) === Ne(pU.notes) || this.view.dispatch({
            effects: Le.of({
              runKey: FU,
              notes: TU
            })
          })
        }
      }, {
        provide: UU => oU.i.ZF.of((jU => {
          var eU, nU;
          return null !== (eU = null === (nU = jU.plugin(UU)) || void 0 === nU ? void 0 : nU.ZF) && void 0 !== eU ? eU : oU.c.none
        }))
      });
      return [OU, TU, (0, oU.C)({
        class: "cm-codeNotesGutter",
        markers: UU => {
          const {
            doc: jU
          } = UU.state, eU = UU.state.field(OU).placed.map((UU => new oe(UU).range(jU.line(UU.lineNow).from)));
          return XU.y.of(eU, !0)
        },
        initialSpacer: () => new oe(null),
        domEventHandlers: {
          mousedown: (UU, jU, eU) => {
            const nU = ((UU, jU) => {
              const {
                placed: eU,
                openLine: nU
              } = UU.state.field(OU), FU = eU.find((UU => UU.lineNow === jU));
              return !!FU && (UU.dispatch({
                effects: Se.of(nU === FU.line ? null : FU.line)
              }), !0)
            })(UU, UU.state.doc.lineAt(jU.from).number);
            return nU && eU.preventDefault(), nU
          }
        }
      })]
    }
    var Be = eU(42655);

    function Ze(UU, jU, eU) {
      const nU = eU || "\n",
        FU = UU.getSourceFile(jU);
      (null === FU || void 0 === FU ? void 0 : FU.text) !== nU && (FU && UU.deleteFile(jU), UU.createFile(jU, nU))
    }
    const re = new WeakMap;

    function Ye(UU, jU) {
      let eU;
      const nU = new Map;
      return FU => {
        var OU, pU, KU;
        null === (OU = eU) || void 0 === OU || OU.disconnect(), eU = new Ge;
        const TU = eU.whenVisible,
          wU = UU.languageService.getCompletionsAtPosition(jU, FU.pos, {}),
          qU = UU.getSourceFile(jU);
        if (!wU) return {
          from: FU.pos,
          options: []
        };
        let uU = null !== (pU = null === (KU = wU.optionalReplacementSpan) || void 0 === KU ? void 0 : KU.start) && void 0 !== pU ? pU : FU.pos;
        if (!wU.optionalReplacementSpan) {
          const UU = FU.state.doc.sliceString(0, FU.pos);
          for (; uU > 0 && /[\w$]/.test(UU[uU - 1]);) uU--
        }
        const AU = wU.entries.filter((UU => UU.kind !== WU().ScriptElementKind.warning));
        return {
          from: uU,
          options: AU.map((eU => {
            var OU, pU, KU, wU;
            const AU = null !== (OU = null === (pU = eU.replacementSpan) || void 0 === pU ? void 0 : pU.start) && void 0 !== OU ? OU : uU,
              lU = eU.replacementSpan ? eU.replacementSpan.start + eU.replacementSpan.length : FU.pos,
              JU = null !== (KU = eU.insertText) && void 0 !== KU ? KU : eU.name;
            let aU;
            const zU = () => (aU || UU.getSourceFile(jU) !== qU || (aU = UU.languageService.getCompletionEntryDetails(jU, FU.pos, eU.name, {}, eU.source, {}, eU.data)), aU),
              fU = {
                label: eU.name,
                info: () => {
                  var UU;
                  const jU = WU().displayPartsToString(null === (UU = zU()) || void 0 === UU ? void 0 : UU.documentation);
                  return jU ? document.createTextNode(jU) : null
                },
                apply: UU => {
                  UU.dispatch({
                    changes: {
                      from: AU,
                      to: lU,
                      insert: JU
                    },
                    selection: {
                      anchor: AU + JU.length
                    }
                  })
                }
              };
            return re.set(fU, {
              details: zU,
              whenVisible: TU,
              knownType: nU,
              typeKey: `${eU.name}\0${null!==(wU=eU.source)&&void 0!==wU?wU:""}`
            }), fU
          }))
        }
      }
    }
    const Ie = {
      position: 80,
      render(UU) {
        const jU = re.get(UU);
        if (!jU) return null;
        const eU = document.createElement("span");
        return eU.className = "cm-completionDetail", eU.textContent = jU.knownType.get(jU.typeKey) || "\xa0", jU.whenVisible(eU, (() => {
          const UU = jU.details();
          if (UU) {
            const nU = WU().displayPartsToString(UU.displayParts);
            jU.knownType.set(jU.typeKey, nU), eU.textContent = nU || "\xa0"
          }
        })), eU
      }
    };
    class Ge {
      constructor() {
        this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((UU => {
          for (const nU of UU) {
            var jU, eU;
            if (nU.isIntersecting) null === (jU = this.observer) || void 0 === jU || jU.unobserve(nU.target), null === (eU = this.callbacks.get(nU.target)) || void 0 === eU || eU()
          }
        })), this.whenVisible = (UU, jU) => {
          this.observer ? (this.callbacks.set(UU, jU), this.observer.observe(UU)) : jU()
        }
      }
      disconnect() {
        var UU;
        null === (UU = this.observer) || void 0 === UU || UU.disconnect()
      }
    }
    var he = eU(1435);
    const Ve = new Set(["(", "{", "[", "<"]),
      ye = new Set([")", "}", "]", ">"]),
      ie = {
        text: "var(--codeTooltipText, white)",
        parameterName: "var(--codeTooltipParameterName, orange)",
        parameter: "var(--codeTooltipParameter, cyan)",
        suffix: "var(--codeTooltipSuffix, pink)",
        docs: "var(--codeTooltipDocs, gray)"
      };

    function ge(UU) {
      let jU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;

      function eU(UU, jU) {
        let eU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const nU = [];
        for (const FU of UU) {
          let UU;
          UU = "punctuation" === FU.kind ? ie.text : "parameterName" === FU.kind ? ie.parameterName : jU, nU.push({
            str: FU.text,
            style: {
              color: UU,
              opacity: eU ? .5 : void 0
            }
          })
        }
        return nU
      }
      const nU = [];
      if (nU.push(...eU(UU.prefixDisplayParts, ie.text)), UU.parameters.length > 0) {
        nU.push("\n");
        for (let FU = 0; FU < UU.parameters.length; FU++) {
          const OU = UU.parameters[FU];
          nU.push("\t"), nU.push(...eU(OU.displayParts, ie.parameter, null !== jU && FU !== jU)), nU.push("\n")
        }
      }
      return nU.push(...eU(UU.suffixDisplayParts, ie.suffix)), UU.documentation && (nU.push("\n\n"), nU.push(...eU(UU.documentation, ie.docs))), nU
    }
    var Qe = function(UU) {
      return UU[UU.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", UU[UU.DuplicateIdentifier = 2300] = "DuplicateIdentifier", UU
    }(Qe || {});
    const Ce = new Set([Qe.DuplicateIdentifier]),
      me = new Set([Qe.VariableDefinedElsewhere]),
      ke = new Set([]),
      se = "/index.js";

    function be(UU) {
      return "/" + UU
    }

    function Me(UU) {
      return !!UU && ((0, DU.p)(UU) || (0, DU.n)(UU))
    }

    function xe(UU, jU, eU) {
      return () => {
        let nU = [...jU.languageService.getSemanticDiagnostics(eU), ...jU.languageService.getSyntacticDiagnostics(eU)];
        return nU = nU.filter((UU => !(0, SU.I)(UU.start) && !(0, SU.I)(UU.length) && !Ce.has(UU.code))), UU || (nU = nU.filter((UU => !me.has(UU.code)))), nU.map((UU => ({
          from: UU.start,
          to: UU.start + UU.length,
          message: "string" === typeof UU.messageText ? UU.messageText : UU.messageText.messageText,
          severity: ke.has(UU.code) ? "warning" : "error"
        })))
      }
    }

    function ve(UU) {
      return jU => {
        const eU = document.createElement("div");
        eU.className = "CodeEditorTooltip";
        let nU = !1;
        return queueMicrotask((() => {
          nU || (KU.render((0, he.jsx)(AU.c, {
            text: UU
          }), eU), jU.requestMeasure())
        })), {
          dom: eU,
          destroy() {
            nU = !0, queueMicrotask((() => {
              KU.unmountComponentAtNode(eU)
            }))
          }
        }
      }
    }

    function Pe(UU, jU, eU) {
      return nU => {
        var FU;
        if (!jU) return [];
        const OU = null === (FU = nU.selection.pA[0]) || void 0 === FU ? void 0 : FU.head;
        if (void 0 === OU) return [];
        const pU = UU.languageService.getSignatureHelpItems(eU, OU, {});
        if (!pU || !pU.items.length) return [];
        const KU = pU.applicableSpan.start - pU.items[0].prefixDisplayParts.map((UU => UU.text)).join("").length,
          TU = pU.applicableSpan.start,
          wU = nU.doc.lineAt(OU),
          qU = wU.from,
          uU = Math.min(wU.to, OU);
        let AU, lU;
        return KU < qU ? (AU = qU, lU = uU) : (AU = KU, lU = TU), [{
          pos: AU,
          end: lU,
          above: !1,
          create: ve(ge(pU.items[0], pU.argumentIndex))
        }]
      }
    }

    function de(UU, jU) {
      return (eU, nU, FU) => {
        const OU = UU.languageService.getQuickInfoAtPosition(jU, nU);
        if (!OU) return [];
        const pU = OU.textSpan.start,
          KU = OU.textSpan.start + OU.textSpan.length;
        if (nU < pU || nU >= KU) return [];
        if (OU.kind === WU().ScriptElementKind.memberFunctionElement || OU.kind === WU().ScriptElementKind.variableElement && "declare" === OU.kindModifiers) {
          const UU = OU.displayParts.findIndex((UU => "space" === UU.kind)); - 1 !== UU && (OU.displayParts = OU.displayParts.slice(UU));
          const jU = {
              prefixDisplayParts: [],
              parameters: [],
              suffixDisplayParts: [],
              documentation: []
            },
            eU = OU.displayParts.findIndex((UU => "punctuation" === UU.kind && "(" === UU.text)); - 1 !== eU && (jU.prefixDisplayParts = OU.displayParts.slice(0, eU + 1), OU.displayParts = OU.displayParts.slice(eU + 1));
          const nU = OU.displayParts.findLastIndex((UU => "punctuation" === UU.kind && ")" === UU.text)); - 1 !== nU && (jU.suffixDisplayParts = OU.displayParts.slice(nU), OU.displayParts = OU.displayParts.slice(0, nU));
          let FU = 0,
            TU = [];
          for (const pU of OU.displayParts)
            if (Ve.has(pU.text) ? FU++ : ye.has(pU.text) && FU--, "lineBreak" !== pU.kind) {
              if ("space" === pU.kind) {
                if (0 === TU.length) continue;
                TU.push({
                  kind: "space",
                  text: " "
                })
              } else TU.push(pU);
              0 === FU && "," === pU.text && (jU.parameters.push({
                displayParts: TU
              }), TU = [])
            } return TU.length > 0 && jU.parameters.push({
            displayParts: TU
          }), jU.documentation = OU.documentation, [{
            pos: pU,
            end: KU,
            above: !0,
            create: ve(ge(jU))
          }]
        }
        const TU = [];
        for (const UU of OU.displayParts) TU.push({
          str: UU.text,
          style: {
            color: ie.text
          }
        });
        if (OU.documentation) {
          TU.push("\n\n");
          for (const UU of OU.documentation) TU.push({
            str: UU.text,
            style: {
              color: ie.docs
            }
          })
        }
        return [{
          pos: pU,
          end: KU,
          above: !0,
          create: ve(TU)
        }]
      }
    }
    const Un = {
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
      semicolons: WU().SemicolonPreference.Insert
    };
    const jn = OU.j.define(),
      en = {
        lineNumbers: !0,
        tabSize: 4
      };

    function nn(UU) {
      let {
        isLobbyCode: jU,
        code: eU,
        onChange: KU,
        canEditCode: AU,
        setTemporaryMessage: JU,
        onEscape: SU,
        showTooltips: kU,
        lightMode: sU,
        collabState: MU,
        onRemoteDocChange: xU,
        files: vU,
        activePath: PU,
        pluginName: Uj,
        pluginFile: jj,
        pluginSource: ej,
        setActiveDocReplacer: Fj,
        showAiHints: pj,
        canAiChangeCode: Kj = AU,
        consoleStore: wj
      } = UU;
      const [qj, uj] = (0, pU.useState)(null), Aj = null === MU || void 0 === MU ? void 0 : MU.version, lj = null === MU || void 0 === MU ? void 0 : MU.clientID, Jj = (0, pU.useRef)({
        isLobbyCode: jU,
        files: vU,
        code: eU,
        activePath: PU
      }), Wj = (0, pU.useRef)(xU);
      Wj.current = xU;
      const aj = (0, pU.useRef)(null),
        zj = (0, pU.useRef)(MU);
      zj.current = MU;
      const Hj = (0, pU.useRef)(null),
        Dj = (0, pU.useRef)(null),
        Rj = (0, pU.useRef)(null),
        Lj = (0, pU.useRef)(SU);
      Lj.current = SU;
      const Sj = (0, pU.useRef)(eU);
      Sj.current = eU;
      const cj = (0, pU.useRef)(ej);
      cj.current = ej;
      const [Nj] = (0, Be.u)(Be.m), [Xj] = (0, Be.u)(Be.r), [Ej] = (0, Be.u)(Be.s), rj = function(UU, jU, eU, nU) {
        return eU ? `/plugin-preview/${eU}/${null!==nU&&void 0!==nU?nU:"index.ts"}` : UU ? be(null !== jU && void 0 !== jU ? jU : HU.f) : se
      }(jU, PU, Uj, jj);
      (0, pU.useEffect)((() => {
        !async function() {
          const {
            isLobbyCode: UU,
            files: jU,
            code: eU,
            activePath: nU
          } = Jj.current, FU = {
            allowJs: !0,
            checkJs: !1,
            noLib: !0,
            strict: !1,
            module: WU().ModuleKind.ESNext,
            moduleResolution: WU().ModuleResolutionKind.Bundler,
            target: WU().ScriptTarget.ES2015,
            paths: {
              "@bloxd": ["/node_modules/@bloxd/index.d.ts"],
              ...Object.fromEntries(Object.values(tU.d).map((UU => [UU.specifier, [UU.typesVfsPath]])))
            }
          }, OU = new Map, pU = [];
          if (UU) {
            const UU = null !== jU && void 0 !== jU ? jU : {
              [HU.f]: eU || "\n"
            };
            for (const [jU, eU] of Object.entries(UU)) {
              const UU = be(jU);
              OU.set(UU, eU || "\n"), pU.push(UU)
            }
            const FU = be(null !== nU && void 0 !== nU ? nU : HU.f);
            OU.has(FU) ? OU.set(FU, eU || "\n") : (OU.set(FU, eU || "\n"), pU.push(FU)), OU.set("/node_modules/@bloxd/index.d.ts", qU.default), pU.push("/node_modules/@bloxd/index.d.ts");
            for (const jU of Object.values(tU.d)) {
              OU.set(jU.typesVfsPath, jU.types), pU.push(jU.typesVfsPath);
              for (const [UU, eU] of Object.entries(jU.files)) {
                const nU = `/plugin-preview/${jU.name}/${UU}`;
                OU.set(nU, eU || "\n"), pU.push(nU)
              }
            }
          } else OU.set(se, eU || "\n"), pU.push(se);
          OU.set("/globals.d.ts", UU ? wU.e : TU.b), OU.set("/lib.d.ts", uU.e), pU.push("/globals.d.ts", "/lib.d.ts");
          const KU = lU.d(OU),
            AU = lU.g(KU, pU, WU(), FU);
          uj({
            Zu: AU,
            fsMap: OU
          })
        }()
      }), []), (0, pU.useEffect)((() => {
        var UU, nU;
        if (!qj || !jU) return;
        const {
          Zu: FU,
          fsMap: OU
        } = qj;
        if (function(UU, jU, eU) {
            const nU = new Set;
            for (const [FU, OU] of Object.entries(eU)) {
              const eU = be(FU);
              nU.add(eU);
              const pU = OU || "\n";
              jU.get(eU) !== pU && (jU.set(eU, pU), Ze(UU, eU, pU))
            }
            for (const FU of [...jU.keys()]) "/globals.d.ts" === FU || "/lib.d.ts" === FU || FU.startsWith("/node_modules/") || FU.startsWith("/plugin-preview/") || nU.has(FU) || (jU.delete(FU), UU.getSourceFile(FU) && UU.deleteFile(FU))
          }(FU, OU, null !== vU && void 0 !== vU ? vU : {
            [HU.f]: eU || "\n"
          }), Uj) return void Ze(FU, rj, ej || "\n");
        const pU = null !== (UU = null === (nU = aj.current) || void 0 === nU ? void 0 : nU.state.doc.toString()) && void 0 !== UU ? UU : eU;
        Ze(FU, rj, pU || "\n")
      }), [vU, PU, qj, Uj, ej, rj, eU, jU]), (0, pU.useEffect)((() => {
        if (!qj) return;
        const {
          Zu: UU
        } = qj;
        Ze(UU, rj, (Uj ? ej : eU) || "\n")
      }), [eU, Uj, ej, rj, qj]), (0, pU.useEffect)((() => () => {
        Dj.current && (Dj.current(), Dj.current = null)
      }), []), (0, pU.useEffect)((() => (Fj(((UU, jU) => {
        if (Uj) return !1;
        const eU = aj.current,
          nU = zj.current,
          FU = nU ? (0, DU.x)(nU.docKey) : null;
        if (!eU || !nU || Hj.current !== nU.clientID || UU !== FU) return !1;
        const OU = eU.state.doc.toString();
        return OU !== jU && eU.dispatch({
          changes: {
            from: 0,
            to: OU.length,
            insert: jU
          }
        }), !0
      })), () => {
        aj.current = null, Hj.current = null, Fj(null)
      })), [Fj, Uj]);
      const Yj = jU ? Uj ? null : null !== PU && void 0 !== PU ? PU : HU.f : vj.e,
        Ij = Oj(aj, Yj);
      Tj(aj, JU), (0, LU.f)("FormatCode", (() => {
        if (!qj || !aj.current || Uj) return;
        const {
          Zu: UU,
          fsMap: eU
        } = qj, nU = UU.getSourceFile(rj).getFullText();
        let FU = 0;
        if (jU && vU)
          for (const [jU, KU] of Object.entries(vU)) jU !== (null !== PU && void 0 !== PU ? PU : HU.f) && (FU += KU.length);
        const OU = function(UU, jU, eU, nU, FU) {
          const OU = UU.languageService.getFormattingEditsForDocument(nU, Un);
          if (!OU.length) return cU.e.error("Code is already formatted.");
          OU.sort(((UU, jU) => jU.span.start - UU.span.start));
          let pU = UU.getSourceFile(nU).getFullText();
          for (const KU of OU) pU = pU.slice(0, KU.span.start) + KU.qK + pU.slice(KU.span.start + KU.span.length);
          return pU !== (eU ? (0, RU.o)(pU, FU) : (0, RU.l)(pU)) ? cU.e.error("Formatting the code will go beyond the character limit.") : cU.e.value(pU)
        }(UU, 0, jU, rj, FU);
        if (OU.isError()) return void JU({
          message: OU.asError().message,
          type: "warning"
        });
        const pU = OU.getValue();
        pU && (aj.current.dispatch({
          changes: {
            from: 0,
            to: nU.length,
            insert: pU
          },
          selection: {
            anchor: pU.length
          }
        }), Ze(UU, rj, pU), KU(pU))
      }));
      const Gj = (0, pU.useMemo)((() => {
        if (!qj) return [];
        const {
          Zu: UU,
          fsMap: eU
        } = qj;
        ! function(UU, jU, eU, nU) {
          if (UU.getSourceFile(eU)) return;
          const FU = nU || "\n";
          jU.set(eU, FU), UU.createFile(eU, FU)
        }(UU, eU, rj, (Uj ? cj.current : Sj.current) || "\n");
        const pU = jU && Me(Uj ? null !== jj && void 0 !== jj ? jj : "index.ts" : PU),
          KU = [(0, FU.e)({
            jsx: !1,
            typescript: pU
          }), OU.g.highest(OU.d.domEventHandlers({
            keydown: UU => (UU.stopPropagation(), !1)
          })), OU.g.lowest(OU.d.domEventHandlers({
            keydown: UU => "Escape" === UU.key && (Lj.current(), !0)
          })), (0, nU.e)({
            override: [Ye(UU, rj)],
            addToOptions: [Ie]
          }), oU.k.fromClass(class {
            constructor(UU) {
              this.view = UU, this.timeout = null, this.scheduleParse()
            }
            update(UU) {
              (UU.docChanged || UU.viewportChanged) && this.scheduleParse()
            }
            destroy() {
              null !== this.timeout && (clearTimeout(this.timeout), this.timeout = null)
            }
            scheduleParse() {
              null === this.timeout && (this.timeout = setTimeout((() => {
                this.timeout = null;
                const UU = this.view.viewport.to;
                (0, VU.bb)(this.view.state, UU) || (0, VU.L)(this.view, UU, yU) || this.scheduleParse()
              }), iU))
            }
          }), ...dU, ...nj, OU.d.lineWrapping, OU.k.define({
            create: Pe(UU, kU, rj),
            update(jU, eU) {
              const nU = eU.effects.some((UU => UU.is(jn)));
              return eU.docChanged || eU.selection || nU ? (Ze(UU, rj, eU.state.doc.toString()), Pe(UU, kU, rj)(eU.state)) : jU
            },
            provide: UU => OU.w.computeN([UU], (jU => jU.field(UU)))
          }), (0, OU.s)(de(UU, rj)), (0, zU.f)(xe(jU, UU, rj)), OU.l.fromClass(class {
            constructor(UU) {
              this.view = UU, this.searchPanel = null
            }
            update(UU) {
              const jU = UU.view.dom.querySelector(".cm-search");
              if (jU !== this.searchPanel) {
                if (this.searchPanel = jU, !this.searchPanel) return;
                this.searchPanel.addEventListener("keydown", (UU => {
                  "Escape" === UU.key && (0, aU.d)(this.view), UU.stopPropagation()
                }))
              }
            }
          })];
        var TU;
        jU && !Uj && Ej && KU.push((TU = {
          source: YU.e,
          now: Date.now,
          translate: fj,
          plainWords: tj
        }, [oj.init((() => Bj(TU))), Zj(TU), hj(TU)])), pj && !Uj && KU.push(ee(jU ? null !== PU && void 0 !== PU ? PU : HU.f : vj.e, Kj)), wj && !Uj && KU.push(Ee(jU ? null !== PU && void 0 !== PU ? PU : HU.f : vj.e, {
          errors: Nj,
          logs: Xj
        }, wj));
        const wU = zj.current;
        if (wU && !Uj) {
          KU.push(... function(UU, jU, eU, nU, FU) {
            let OU = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const pU = (0, DU.x)(eU),
              KU = oU.k.fromClass(class {
                constructor(UU) {
                  this.view = UU, this.pushing = !1, this.pushTimeout = null, this.pushDelayTimeout = null, this.cursorTimeout = null, this.lastPushTime = 0, this.pulling = !1, this.pullPending = !1, this.lastCursorSent = 0, this.destroyed = !1, this.subToken = void 0, this.queuedRuns = [], this.runToken = void 0, this.subToken = ZU.m.subscribe("codeCollab", (UU => {
                    UU.docKey === pU && UU.type === DU.h.Updates && (UU.updates ? this.applyUpdates(UU.updates) : this.pull())
                  })), this.runToken = ZU.m.subscribe("codeCollabRun", (UU => {
                    UU.docKey === pU && (this.queuedRuns.push({
                      runId: UU.runId,
                      queuedAt: Date.now()
                    }), this.sendRuns())
                  })), this.pull()
                }
                sendRuns() {
                  if ((0, NU.e)(this.view.state).length > 0) return;
                  const UU = Date.now() - YU.c / 2;
                  for (const {
                      runId: jU,
                      queuedAt: eU
                    }
                    of this.queuedRuns) eU >= UU && EU.gameBridge.send("sendCodeCollab", {
                    Zn: DU.e.Run,
                    rn: pU,
                    Yn: jU
                  });
                  this.queuedRuns = []
                }
                applyUpdates(UU) {
                  const jU = JSON.parse(UU).map((UU => ({
                    clientID: UU.clientID,
                    changes: XU.ChangeSet.fromJSON(UU.changes)
                  })));
                  jU.length > 0 && (this.view.dispatch((0, NU.d)(this.view.state, jU)), FU && FU(this.view.state.doc.toString())), this.clearPushState(), this.push(), this.sendRuns()
                }
                clearPushState() {
                  this.pushing = !1, this.pushTimeout && (clearTimeout(this.pushTimeout), this.pushTimeout = null), this.pushDelayTimeout && (clearTimeout(this.pushDelayTimeout), this.pushDelayTimeout = null)
                }
                update(UU) {
                  OU && (UU.docChanged && this.push(), this.sendCursor())
                }
                push() {
                  const UU = (0, NU.e)(this.view.state);
                  if (this.pushing || !UU.length) return;
                  const jU = Date.now() - this.lastPushTime;
                  if (jU < hU) return void(this.pushDelayTimeout || (this.pushDelayTimeout = setTimeout((() => {
                    this.pushDelayTimeout = null, this.push()
                  }), hU - jU)));
                  this.pushing = !0, this.lastPushTime = Date.now(), this.pushTimeout = setTimeout((() => {
                    this.clearPushState(), this.push()
                  }), IU);
                  const eU = (0, NU.c)(this.view.state),
                    FU = UU.map((UU => ({
                      clientID: UU.clientID,
                      changes: UU.changes.toJSON()
                    }))),
                    OU = JSON.stringify(FU);
                  OU.length <= DU.j ? EU.gameBridge.send("sendCodeCollab", {
                    Zn: DU.e.Push,
                    rn: pU,
                    Yn: eU,
                    Vn: OU
                  }) : (0, rU.postJsonWithMetricsCookiesAndJsonResponse)(`${nU.gsUrl}/code/collab-push`, BU.m["collab-push"].toBuffer({
                    gameNameWithVariation: nU.gameNameWithVariation,
                    lobbyName: nU.lobbyName,
                    docKey: pU,
                    version: eU,
                    updates: OU
                  }), {
                    retries: 0
                  }).catch((UU => {
                    console.error("[CodeCollab] HTTP push failed", UU)
                  }))
                }
                pull() {
                  if (this.destroyed) return;
                  if (this.pulling) return void(this.pullPending = !0);
                  this.pulling = !0, this.pullPending = !1;
                  const UU = (0, NU.c)(this.view.state);
                  (0, rU.postJsonWithMetricsCookiesAndJsonResponse)(`${nU.gsUrl}/code/collab-pull`, BU.m["collab-pull"].toBuffer({
                    gameNameWithVariation: nU.gameNameWithVariation,
                    lobbyName: nU.lobbyName,
                    docKey: pU,
                    fromVersion: UU
                  }), {
                    retries: 1
                  }).then((UU => {
                    this.destroyed || (UU.fullDoc ? ZU.m.Au("codeCollabRejoin", {
                      docKey: pU,
                      doc: UU.fullDoc,
                      version: UU.version
                    }) : this.applyUpdates(UU.updates))
                  })).catch((UU => {
                    console.error("[CodeCollab] Pull failed", UU)
                  })).finally((() => {
                    this.pulling = !1, this.pullPending && this.pull()
                  }))
                }
                sendCursor() {
                  const UU = Date.now();
                  if (UU - this.lastCursorSent < GU) return void(this.cursorTimeout || (this.cursorTimeout = setTimeout((() => {
                    this.cursorTimeout = null, this.sendCursor()
                  }), GU)));
                  this.lastCursorSent = UU;
                  const jU = this.view.state.selection.main;
                  EU.gameBridge.send("sendCodeCollab", {
                    Zn: DU.e.Cursor,
                    rn: pU,
                    Cn: jU.anchor,
                    mn: jU.head
                  })
                }
                destroy() {
                  this.destroyed = !0, ZU.m.unsubscribe(this.subToken), ZU.m.unsubscribe(this.runToken), this.clearPushState(), this.cursorTimeout && clearTimeout(this.cursorTimeout)
                }
              });
            return [(0, NU.b)({
              startVersion: UU,
              clientID: jU
            }), KU]
          }(Aj, lj, wU.docKey, wU.httpConfig, (UU => {
            var jU;
            null === (jU = Wj.current) || void 0 === jU || jU.call(Wj, UU)
          }), AU));
          const UU = function(UU, jU) {
            const eU = (0, DU.x)(UU);
            return {
              extensions: [bU],
              connect(UU) {
                if (jU) {
                  const eU = jU.map((UU => QU.of({
                    playerId: UU.playerId,
                    playerName: UU.playerName,
                    colour: UU.colour,
                    anchor: UU.anchor,
                    head: UU.head,
                    lastMoved: Date.now()
                  })));
                  eU.length > 0 && UU.dispatch({
                    effects: eU
                  })
                }
                const nU = ZU.m.subscribe("codeCollab", (jU => {
                    if (jU.docKey === eU)
                      if (jU.type === DU.h.RemoteCursor) UU.dispatch({
                        effects: QU.of({
                          playerId: jU.playerId,
                          playerName: jU.playerName,
                          colour: jU.colour,
                          anchor: jU.anchor,
                          head: jU.head,
                          lastMoved: Date.now()
                        })
                      });
                      else if (jU.type === DU.h.Presence) {
                      const eU = JSON.parse(jU.peers),
                        nU = new Set(eU.map((UU => UU.playerId))),
                        FU = UU.state.field(bU),
                        OU = [];
                      for (const [UU] of FU.cursors) nU.has(UU) || OU.push(CU.of(UU));
                      OU.length > 0 && UU.dispatch({
                        effects: OU
                      })
                    }
                  })),
                  FU = setInterval((() => {
                    UU.dom.isConnected ? UU.dispatch({
                      effects: mU.of(Date.now())
                    }) : clearInterval(FU)
                  }), gU);
                return () => {
                  ZU.m.unsubscribe(nU), clearInterval(FU)
                }
              }
            }
          }(wU.docKey, wU.existingCursors);
          KU.push(...UU.extensions), Rj.current = UU.connect
        } else Rj.current = null;
        return KU
      }), [jU, qj, kU, Aj, lj, rj, PU, Uj, jj, AU, pj, Kj, Nj, Xj, Ej, wj]);
      if (!qj || !MU && !Uj) return (0, he.jsx)("div", {
        className: "CodeEditorContent",
        children: (0, he.jsx)(fU.e, {})
      });
      const Vj = Uj ? `plugin-${Uj}-${null!==jj&&void 0!==jj?jj:"index.ts"}` : MU ? `collab-${MU.clientID}` : `local-${jU}`;
      return (0, he.jsx)(OU.o, {
        value: Uj ? null !== ej && void 0 !== ej ? ej : "" : eU,
        onChange: KU,
        extensions: Gj,
        className: "CodeEditorContent",
        theme: sU ? xj : "dark",
        editable: AU && !Uj,
        basicSetup: en,
        onCreateEditor: UU => {
          var jU;
          aj.current = UU, Hj.current = null !== (jU = null === MU || void 0 === MU ? void 0 : MU.clientID) && void 0 !== jU ? jU : null, Ij(UU), Dj.current && Dj.current(), Rj.current && (Dj.current = Rj.current(UU))
        }
      }, Vj)
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);