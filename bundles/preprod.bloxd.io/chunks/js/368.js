export const id = 368;
export const ids = [368];
export const modules = {
  55050: (ee, Pe, Ne) => {
    Ne.r(Pe), Ne.d(Pe, {
      default: () => MM
    });
    var Me = Ne(55056),
      qe = Ne(55097),
      ye = Ne(55105),
      Ye = Ne(64),
      te = Ne(80),
      le = Ne(55123),
      se = Ne(55130),
      Qe = Ne(7814),
      xe = Ne(55132),
      Re = Ne(2610),
      Le = Ne(55137),
      me = Ne(55151),
      he = Ne.n(me),
      ue = Ne(55107),
      He = Ne(55115),
      Xe = Ne(1982),
      de = Ne(42191),
      Ve = Ne(792),
      Fe = Ne(4256),
      Se = Ne(41276),
      Ze = Ne(1966),
      je = Ne(755),
      Ke = Ne(1583),
      ze = Ne(55214),
      We = Ne(55060),
      ke = Ne(55064),
      De = Ne(2640),
      Je = Ne(3472),
      ve = Ne(29),
      pe = Ne(1464),
      Ae = Ne(42280);
    const ne = 1e4,
      Ue = 250,
      we = 250;
    var Ee = Ne(55088);
    const Te = 50,
      oe = 100;
    const ge = 2e3,
      Ge = We.L.define(),
      re = We.L.define(),
      Be = We.L.define();
    class Ce extends ke.q {
      constructor(ee, Pe, Ne) {
        super(), this.colour = ee, this.playerName = Pe, this.showName = Ne
      }
      toDOM() {
        const ee = document.createElement("span");
        ee.className = "cm-remote-cursor-wrapper", ee.style.borderLeftColor = this.colour;
        const Pe = document.createElement("span");
        if (Pe.className = "cm-remote-cursor", Pe.style.borderLeftColor = this.colour, ee.appendChild(Pe), this.showName) {
          const Pe = document.createElement("span");
          Pe.className = "cm-remote-cursor-name", Pe.style.backgroundColor = this.colour, Pe.textContent = this.playerName, ee.appendChild(Pe)
        }
        return ee
      }
      eq(ee) {
        return this.colour === ee.colour && this.playerName === ee.playerName && this.showName === ee.showName
      }
      get estimatedHeight() {
        return -1
      }
      ignoreEvent() {
        return !0
      }
    }

    function fe(ee, Pe) {
      const Ne = [],
        Me = [];
      for (const [, Ye] of ee) {
        const ee = Pe - Ye.lastMoved < ge;
        if (Ne.push({
            pos: Ye.head,
            decoration: ke.c.widget({
              widget: new Ce(Ye.colour, Ye.playerName, ee),
              side: 1
            })
          }), Ye.anchor !== Ye.head) {
          const ee = Math.min(Ye.anchor, Ye.head),
            Pe = Math.max(Ye.anchor, Ye.head);
          Me.push({
            from: ee,
            to: Pe,
            decoration: ke.c.mark({
              class: "cm-remote-selection",
              attributes: {
                style: `background-color: ${Ye.colour}33`
              }
            })
          })
        }
      }
      const qe = new We.E,
        ye = [];
      for (const Ye of Ne) ye.push({
        bias: 1,
        deco: Ye.decoration,
        from: Ye.pos,
        to: Ye.pos
      });
      for (const Ye of Me) ye.push({
        bias: 0,
        deco: Ye.decoration,
        from: Ye.from,
        to: Ye.to
      });
      ye.sort(((ee, Pe) => ee.from - Pe.from || ee.deco.startSide - Pe.deco.startSide || ee.bias - Pe.bias));
      for (const Ye of ye) qe.add(Ye.from, Ye.to, Ye.deco);
      return qe.finish()
    }
    const Ie = We.M.define({
      create: () => ({
        cursors: new Map,
        IP: ke.c.none
      }),
      update(ee, Pe) {
        let Ne = ee.cursors,
          Me = !1;
        if (Pe.docChanged) {
          const ee = new Map;
          for (const [Me, qe] of Ne) ee.set(Me, {
            ...qe,
            anchor: Pe.changes.mapPos(qe.anchor, 1),
            head: Pe.changes.mapPos(qe.head, 1)
          });
          Ne = ee, Me = !0
        }
        for (const qe of Pe.effects)
          if (qe.is(Ge)) {
            if (!Number.isInteger(qe.value.anchor) || !Number.isInteger(qe.value.head)) {
              console.warn(`Code Editor: ignored player ${qe.value.playerId}'s cursor at ${qe.value.anchor}-${qe.value.head}`);
              continue
            }
            const ye = Pe.state.doc.length,
              Ye = {
                ...qe.value,
                anchor: Math.min(qe.value.anchor, ye),
                head: Math.min(qe.value.head, ye)
              };
            Ne === ee.cursors && (Ne = new Map(Ne)), Ne.set(Ye.playerId, Ye), Me = !0
          } else qe.is(re) ? Ne.has(qe.value) && (Ne === ee.cursors && (Ne = new Map(Ne)), Ne.delete(qe.value), Me = !0) : qe.is(Be) && (Me = !0);
        return Me ? {
          cursors: Ne,
          IP: fe(Ne, Date.now())
        } : ee
      },
      provide: ee => ke.i.IP.from(ee, (ee => ee.IP))
    });
    const ie = We.L.define(),
      Oe = ke.c.mark({
        class: "CodeInsertFlash"
      }),
      ce = We.M.define({
        create: () => ke.c.none,
        update(ee, Pe) {
          let Ne = ee.map(Pe.changes);
          for (const Me of Pe.effects) Me.is(ie) && (Ne = Me.value ? ke.c.set(Oe.range(Me.value.from, Me.value.to)) : ke.c.none);
          return Ne
        },
        provide: ee => ke.i.IP.from(ee)
      }),
      ae = We.M.define({
        create: () => !1,
        update: (ee, Pe) => ee || void 0 !== Pe.annotation(We.S.userEvent) && !Pe.annotation(We.S.remote)
      }),
      be = [ce, ae];

    function eP(ee) {
      return ee.field(ae)
    }
    const PP = We.L.define(),
      NP = ["CodeLineFlash", "CodeLineFlashAgain"].map((ee => ke.c.line({
        class: "CodeLineFlash",
        attributes: {
          style: `animation: ${ee} 1500ms ease-out`
        }
      }))),
      MP = [We.M.define({
        create: () => ke.c.none,
        update(ee, Pe) {
          let Ne = ee.map(Pe.changes);
          for (const Me of Pe.effects)
            if (Me.is(PP)) {
              const ee = NP[Ne.iter().value === NP[0] ? 1 : 0];
              Ne = null === Me.value ? ke.c.none : ke.c.set(ee.range(Me.value))
            } return Ne
        },
        provide: ee => ke.i.IP.from(ee)
      }), ke.n.fromClass(class {
        constructor(ee) {
          this.view = ee, this.timer = void 0
        }
        update(ee) {
          ee.transactions.some((ee => ee.effects.some((ee => ee.is(PP) && null !== ee.value)))) && (window.clearTimeout(this.timer), this.timer = window.setTimeout((() => {
            this.view.dispatch({
              effects: PP.of(null)
            })
          }), 1500))
        }
        destroy() {
          window.clearTimeout(this.timer)
        }
      })],
      qP = 3e4;

    function yP(ee, Pe) {
      const Ne = (0, Ye.useRef)(null);
      (0, Ye.useEffect)((() => {
        var ee;
        (null === (ee = Ne.current) || void 0 === ee ? void 0 : ee.path) !== Pe && (Ne.current = null)
      }), [Pe]);
      const Me = ee => {
        var Me;
        const qe = Ne.current;
        if (null === ee || void 0 === ee || !ee.dom.isConnected || !qe || qe.path !== Pe) return;
        Ne.current = null;
        const {
          Ax: Ye
        } = qe;
        if (Ye && null !== Ye.text && performance.now() - Ye.at < qP) {
          const Pe = function(ee, Pe) {
            if (ee === Pe) return null;
            const Ne = Math.min(ee.length, Pe.length);
            let Me = 0;
            for (; Me < Ne && ee[Me] === Pe[Me];) Me++;
            let qe = 0;
            for (; qe < Ne - Me && ee[ee.length - 1 - qe] === Pe[Pe.length - 1 - qe];) qe++;
            return {
              from: Me,
              to: ee.length - qe,
              insert: Pe.slice(Me, Pe.length - qe)
            }
          }(ee.state.doc.toString(), Ye.text);
          null !== Pe && ee.dispatch({
            changes: Pe,
            userEvent: Ye.placed ? "input" : void 0
          })
        }
        const {
          doc: te
        } = ee.state, le = te.line(Math.min(Math.max(qe.line, 1), te.lines)), se = le.from + Math.min(null !== (Me = qe.column) && void 0 !== Me ? Me : 0, le.length), Qe = [ye.b.scrollIntoView(se, {
          y: "center"
        }), ...Ye ? [] : [PP.of(le.from)]];
        ee.dispatch({
          selection: {
            anchor: se
          },
          effects: Qe,
          userEvent: null !== Ye && void 0 !== Ye && Ye.placed ? "select" : void 0
        }), !1 !== (null === Ye || void 0 === Ye ? void 0 : Ye.focused) && ee.focus()
      };
      return (0, Ze.i)("CodeEditorGoToLine", (Pe => {
        Ne.current = Pe, Me(ee.current)
      })), (0, Ze.i)("CodeEditorKeepEdits", (() => {
        const Me = ee.current;
        if (null === Me || !Me.dom.isConnected || null === Pe) return;
        const {
          doc: qe,
          selection: ye
        } = Me.state, {
          head: Ye
        } = ye.main, te = qe.lineAt(Ye), le = {
          text: (0, ze.k)(Me.state).length > 0 ? qe.toString() : null,
          at: performance.now(),
          focused: Me.hasFocus,
          placed: eP(Me.state)
        };
        Ne.current = {
          path: Pe,
          line: te.number,
          column: Ye - te.from,
          Ax: le
        }
      })), ee => {
        var qe;
        const ye = Ne.current;
        !1 === (null === ye || void 0 === ye || null === (qe = ye.Ax) || void 0 === qe ? void 0 : qe.focused) && ye.path === Pe || ee.focus(), Me(ee)
      }
    }
    var YP = Ne(5398),
      tP = Ne(1535);

    function lP(ee, Pe) {
      const {
        t: Ne
      } = (0, tP.D)();
      (0, Ze.i)("CodeEditorInsertText", (Me => {
        let {
          text: qe,
          focus: ye
        } = Me;
        const Ye = ee.current,
          te = null !== Ye && void 0 !== Ye && Ye.dom.isConnected ? function(ee, Pe) {
            if (!eP(ee)) return null;
            const {
              from: Ne,
              to: Me
            } = ee.selection.main, qe = Ne + Pe.length;
            return {
              changes: {
                from: Ne,
                to: Me,
                insert: Pe
              },
              selection: {
                anchor: qe
              },
              effects: [ke.i.scrollIntoView(qe, {
                y: "center"
              }), ie.of({
                from: Ne,
                to: qe
              })],
              userEvent: "input"
            }
          }(Ye.state, qe) : null;
        null !== Ye && null !== te ? (Ye.dispatch(te), ye && Ye.focus(), setTimeout((() => {
          Ye.dom.isConnected && Ye.dispatch({
            effects: ie.of(null)
          })
        }), 1500)) : (0, YP.h)(qe).then((() => {
          Pe({
            message: Ne("codeEditorWorld:pickCopied", {
              coords: qe
            }),
            type: "success"
          })
        }), (ee => {
          console.error("Pick could not copy the coordinates", ee), Pe({
            message: Ne("codeEditorWorld:pickPlaceCursor", {
              coords: qe
            }),
            type: "warning"
          })
        }))
      }))
    }
    var sP = Ne(42274);

    function QP(ee, Pe) {
      var Ne;
      if ("ExportDeclaration" === ee.name) {
        var Me;
        const Ne = null !== (Me = ee.getChild("FunctionDeclaration")) && void 0 !== Me ? Me : ee.getChild("VariableDeclaration");
        return Ne ? QP(Ne, Pe) : []
      }
      if ("FunctionDeclaration" === ee.name || "VariableDeclaration" === ee.name) return ee.getChildren("VariableDefinition");
      const qe = "ExpressionStatement" === ee.name ? null === (Ne = ee.getChild("AssignmentExpression")) || void 0 === Ne ? void 0 : Ne.firstChild : null;
      return "VariableName" === (null === qe || void 0 === qe ? void 0 : qe.name) ? [qe] : "MemberExpression" === (null === qe || void 0 === qe ? void 0 : qe.name) && "globalThis." === Pe(qe.from, qe.from + 11) && qe.lastChild ? [qe.lastChild] : []
    }
    var xP = Ne(42166);
    const RP = 3e3;

    function LP(ee) {
      return ee >= 10 ? 5 * Math.round(ee / 5) : Math.max(1, Math.round(ee))
    }

    function mP(ee) {
      return ee < 10 ? Math.round(10 * ee) / 10 : ee < 1e3 ? Math.round(ee) : 100 * Math.round(ee / 100)
    }

    function hP(ee) {
      const Pe = Math.floor(ee / 1e3);
      return Pe < 60 ? {
        unit: "s",
        count: Pe
      } : {
        unit: "min",
        count: Math.floor(Pe / 60)
      }
    }
    var uP = Ne(9566),
      HP = Ne(1590);

    function XP(ee, Pe) {
      return (0, tP.z)(HP.h.get().getCurrentLanguageCode(), ee, Pe)
    }

    function dP() {
      return HP.h.get().getCurrentLanguageCode() === HP.d.ENGLISH ? uP.p : new Map
    }

    function VP(ee, Pe) {
      let {
        agoMs: Ne
      } = ee;
      if (null === Ne || Ne < 1e3) return Pe("codeEditorWhatRan:justNow");
      const {
        unit: Me,
        count: qe
      } = hP(Ne);
      return Pe("s" === Me ? "codeEditorWhatRan:secondsAgo" : "codeEditorWhatRan:minutesAgo", {
        count: String(qe)
      })
    }

    function FP(ee, Pe) {
      let {
        errors: Ne
      } = ee;
      return 1 === Ne ? Pe("codeEditorConsole:activityErrorsOne") : Pe("codeEditorConsole:activityErrors", {
        count: String(Ne)
      })
    }

    function SP(ee, Pe) {
      let {
        ms: Ne
      } = ee;
      const Me = mP(Ne);
      return Me < 1e3 ? Pe("codeEditorWhatRan:msTotal", {
        ms: String(Me)
      }) : Pe("codeEditorWhatRan:secondsTotal", {
        seconds: (Me / 1e3).toFixed(1)
      })
    }

    function ZP(ee, Pe) {
      let Ne;
      return "waiting" === ee.state ? Pe("codeEditorWhatRan:notYet") : (Ne = "running" === ee.state ? Pe("codeEditorWhatRan:running", {
        count: String(LP(ee.perSecond))
      }) : 1 === ee.runs ? Pe("codeEditorWhatRan:ranOnce", {
        ago: VP(ee, Pe)
      }) : Pe("codeEditorWhatRan:ranTimes", {
        count: String(ee.runs),
        ago: VP(ee, Pe)
      }), Ne = Pe("codeEditorWhatRan:withTotal", {
        label: Ne,
        total: SP(ee, Pe)
      }), ee.errors > 0 ? Pe("codeEditorWhatRan:withErrors", {
        label: Ne,
        errors: FP(ee, Pe)
      }) : Ne)
    }

    function jP(ee, Pe, Ne) {
      const Me = Ne.get(ee);
      return void 0 === Me ? Pe("codeEditorWhatRan:waitsForUnknown") : Pe("codeEditorWhatRan:waitsFor", {
        when: Me
      })
    }
    const KP = 1e3,
      zP = 3e3,
      WP = We.L.define(),
      kP = We.M.define({
        create: () => null,
        update(ee, Pe) {
          for (const Ne of Pe.effects) Ne.is(WP) && (ee = Ne.value);
          return ee
        }
      });

    function DP(ee) {
      var Pe;
      return JSON.stringify(null !== (Pe = null === ee || void 0 === ee ? void 0 : ee.map((ee => {
        let {
          callback: Pe,
          state: Ne,
          runs: Me,
          errors: qe,
          ms: ye,
          fresh: Ye,
          perSecond: te,
          agoMs: le
        } = ee;
        return [Pe, Ne, Me, qe, mP(ye), Ye, LP(te), null === le ? null : hP(le)]
      }))) && void 0 !== Pe ? Pe : null)
    }

    function JP(ee) {
      var Pe;
      let {
        source: Ne,
        now: Me
      } = ee;
      const {
        activity: qe,
        runs: ye
      } = Ne.getState();
      return null === qe || "notStarted" === (null === (Pe = (0, sP.k)(ye)) || void 0 === Pe ? void 0 : Pe.verdict) ? null : function(ee, Pe) {
        const Ne = Math.max(1, ee.windowMs / 1e3);
        return ee.callbacks.filter((ee => {
          let {
            callback: Pe
          } = ee;
          return Pe !== xP.f
        })).map((ee => {
          let {
            callback: Me,
            runs: qe,
            recentRuns: ye,
            errors: Ye,
            ms: te,
            lastRanAt: le
          } = ee;
          const se = null === le ? null : Math.max(0, Pe - le),
            Qe = ye / Ne;
          let xe = "waiting";
          return null !== se && (xe = Qe > 1 ? "running" : "ran"), {
            callback: Me,
            state: xe,
            runs: qe,
            errors: Ye,
            ms: te,
            fresh: null !== se && se <= RP,
            perSecond: Qe,
            agoMs: se
          }
        }))
      }(qe, Me())
    }

    function vP(ee) {
      return ke.n.fromClass(class {
        constructor(Pe) {
          this.view = Pe, this.shown = void 0, this.clearedAt = null, this.unsubscribe = void 0, this.clock = void 0, this.shown = DP(Pe.state.field(kP)), this.unsubscribe = ee.source.subscribe((() => {
            this.refresh()
          })), this.clock = window.setInterval((() => {
            this.refresh()
          }), KP)
        }
        refresh() {
          let Pe = JP(ee);
          const Ne = this.view.state.field(kP);
          null === Pe && null !== Ne ? (this.clearedAt ??= ee.now(), ee.now() - this.clearedAt < zP && (Pe = Ne)) : this.clearedAt = null;
          const Me = DP(Pe);
          Me !== this.shown && (this.shown = Me, this.view.dispatch({
            effects: WP.of(Pe)
          }))
        }
        destroy() {
          this.unsubscribe(), window.clearInterval(this.clock)
        }
      })
    }
    class pP extends ke.q {
      constructor(ee, Pe) {
        super(), this.text = ee, this.className = Pe
      }
      eq(ee) {
        return ee.text === this.text && ee.className === this.className
      }
      toDOM() {
        const ee = document.createElement("span");
        return ee.className = this.className, ee.textContent = this.text, ee
      }
    }
    class AP extends ke.q {
      constructor(ee, Pe) {
        super(), this.title = ee, this.text = Pe
      }
      eq(ee) {
        return ee.title === this.title && ee.text === this.text
      }
      toDOM() {
        const ee = document.createElement("div");
        ee.className = "WhatRanWaitingBox";
        const Pe = document.createElement("strong");
        return Pe.textContent = this.title, ee.append(Pe, ` ${this.text}`), ee
      }
    }

    function nP(ee) {
      let {
        state: Pe,
        fresh: Ne,
        errors: Me
      } = ee;
      return `WhatRan-${Pe}${Ne?" WhatRanFresh":""}${Me>0?" WhatRanErrors":""}`
    }

    function UP(ee, Pe) {
      let {
        translate: Ne,
        plainWords: Me
      } = Pe;
      const qe = ee.field(kP);
      if (null === qe) return ke.c.none;
      const ye = new Map(qe.map((ee => [ee.callback, ee]))),
        Ye = (Pe, Ne) => ee.sliceDoc(Pe, Ne),
        te = Me(),
        le = [];
      for (const {
          callback: se,
          from: Qe,
          to: xe
        }
        of
        function(ee, Pe, Ne) {
          const Me = new Map;
          for (let qe = ee.topNode.firstChild; null !== qe; qe = qe.nextSibling)
            for (const ee of QP(qe, Pe)) {
              const ye = Pe(ee.from, ee.to);
              Ne.has(ye) && (Me.delete(ye), Me.set(ye, {
                callback: ye,
                from: qe.from,
                to: qe.to
              }))
            }
          return [...Me.values()]
        }((0, Ee.nb)(ee), Ye, new Set(ye.keys()))) {
        const Pe = ye.get(se),
          Me = nP(Pe),
          qe = ke.c.line({
            class: `WhatRanLine ${Me}`
          }),
          Ye = ee.doc.lineAt(Qe),
          Re = ee.doc.lineAt(xe);
        for (let Ne = Ye.number; Ne <= Re.number; Ne++) le.push(qe.range(ee.doc.line(Ne).from));
        const Le = new pP(ZP(Pe, Ne), `WhatRanLabel ${Me}`);
        if (le.push(ke.c.widget({
            widget: Le,
            side: 1
          }).range(Ye.to)), "waiting" === Pe.state) {
          const ee = new AP(Ne("codeEditorWhatRan:waitingTitle"), jP(se, Ne, te));
          le.push(ke.c.widget({
            widget: ee,
            block: !0,
            side: 2
          }).range(Ye.to))
        }
      }
      return ke.c.set(le, !0)
    }

    function wP(ee) {
      return We.M.define({
        create: Pe => UP(Pe, ee),
        update: (Pe, Ne) => Ne.state.field(kP) !== Ne.startState.field(kP, !1) || Ne.docChanged || (0, Ee.nb)(Ne.state) !== (0, Ee.nb)(Ne.startState) ? UP(Ne.state, ee) : Pe,
        provide: ee => ke.i.IP.from(ee)
      })
    }
    var EP = Ne(55095);
    const TP = "#e45649",
      oP = "#383a42",
      gP = "#696c77",
      GP = "#986801",
      rP = "#e5e5e6",
      BP = "#fafafa",
      CP = "#eaeaeb",
      fP = "#526fff",
      IP = ke.i.theme({
        "&": {
          color: oP,
          backgroundColor: BP
        },
        ".cm-content": {
          caretColor: fP
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: fP
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: "#d7d8de"
        },
        ".cm-panels": {
          backgroundColor: "#f0f0f1",
          color: oP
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
          backgroundColor: BP,
          color: gP,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: rP
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#555"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: CP
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: CP,
          borderBottomColor: CP
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: rP,
            color: oP
          }
        }
      }, {
        dark: !1
      }),
      iP = Ee.c.define([{
        tag: EP.l.keyword,
        color: "#a626a4"
      }, {
        tag: [EP.l.name, EP.l.deleted, EP.l.character, EP.l.propertyName, EP.l.macroName],
        color: TP
      }, {
        tag: [EP.l.function(EP.l.variableName), EP.l.labelName],
        color: "#4078f2"
      }, {
        tag: [EP.l.color, EP.l.constant(EP.l.name), EP.l.standard(EP.l.name)],
        color: GP
      }, {
        tag: [EP.l.definition(EP.l.name), EP.l.separator],
        color: oP
      }, {
        tag: [EP.l.typeName, EP.l.className, EP.l.number, EP.l.changed, EP.l.annotation, EP.l.modifier, EP.l.self, EP.l.namespace],
        color: "#c18401"
      }, {
        tag: [EP.l.operator, EP.l.operatorKeyword, EP.l.url, EP.l.escape, EP.l.regexp, EP.l.link, EP.l.special(EP.l.string)],
        color: "#0184bc"
      }, {
        tag: [EP.l.meta, EP.l.comment],
        color: gP
      }, {
        tag: EP.l.strong,
        fontWeight: "bold"
      }, {
        tag: EP.l.emphasis,
        fontStyle: "italic"
      }, {
        tag: EP.l.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: EP.l.link,
        color: gP,
        textDecoration: "underline"
      }, {
        tag: EP.l.heading,
        fontWeight: "bold",
        color: TP
      }, {
        tag: [EP.l.atom, EP.l.bool, EP.l.special(EP.l.variableName)],
        color: GP
      }, {
        tag: [EP.l.processingInstruction, EP.l.string, EP.l.inserted],
        color: "#50a14f"
      }, {
        tag: EP.l.invalid,
        color: "#000000"
      }]),
      OP = [IP, (0, Ee.jb)(iP)];
    var cP = Ne(42291),
      aP = Ne(55221);
    const bP = ye.g.define(),
      eN = ye.h.define({
        create: () => !1,
        update(ee, Pe) {
          for (const Ne of Pe.effects) Ne.is(bP) && (ee = Ne.value);
          return ee
        }
      }),
      PN = [{
        action: "explain",
        label: "Explain this"
      }, {
        action: "fix",
        label: "Fix this"
      }, {
        action: "change",
        label: "Change this\u2026"
      }];

    function NN(ee, Pe) {
      return [eN, ye.j.fromClass(class {
        constructor(ee) {
          this.view = ee, this.onDown = ee => {
            const Pe = ee.target instanceof Element && null !== ee.target.closest(".cm-tooltip");
            0 !== ee.button || Pe || this.view.state.field(eN) || this.view.dispatch({
              effects: bP.of(!0)
            })
          }, this.onUp = () => {
            this.view.state.field(eN) && this.view.dispatch({
              effects: bP.of(!1)
            })
          }, ee.dom.addEventListener("mousedown", this.onDown), document.addEventListener("mouseup", this.onUp), window.addEventListener("blur", this.onUp)
        }
        destroy() {
          this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
        }
      }), ye.p.compute(["selection", eN], (Ne => function(ee, Pe, Ne) {
        const Me = ee.selection.main;
        return Me.empty || ee.field(eN) || ee.sliceDoc(Me.from, Me.to).trim().length < 2 ? null : {
          pos: Me.from,
          above: !0,
          create: ee => {
            const Me = document.createElement("div");
            Me.className = "CodeSelectionActions", Me.setAttribute("role", "toolbar"), Me.setAttribute("aria-label", "AI Helper: picked code");
            for (const {
                action: qe,
                label: ye
              }
              of PN) {
              if (!Ne && "explain" !== qe) continue;
              const Ye = document.createElement("button");
              Ye.type = "button", Ye.textContent = ye, "change" !== qe && (Ye.title = aP.e, Ye.dataset.asksAi = "true"), Ye.addEventListener("mousedown", (ee => {
                ee.preventDefault()
              })), Ye.addEventListener("click", (() => {
                const Ne = ee.state.selection.main;
                if (Ne.empty) return;
                const Me = {
                  action: qe,
                  path: Pe,
                  fromLine: ee.state.doc.lineAt(Ne.from).number,
                  toLine: ee.state.doc.lineAt(Ne.to > Ne.from && ee.state.doc.lineAt(Ne.to).from === Ne.to ? Ne.to - 1 : Ne.to).number,
                  text: ee.state.sliceDoc(Ne.from, Ne.to)
                };
                ve.l.Dx("WorldCodeAiSelection", Me), ee.dispatch({
                  selection: {
                    anchor: Ne.to
                  }
                })
              })), Me.appendChild(Ye)
            }
            return {
              dom: Me
            }
          }
        }
      }(Ne, ee, Pe)))]
    }
    var MN = Ne(42265);
    const qN = /(?:api|console)\s*\.\s*log\s*\(\s*/y,
      yN = {
        n: "\n",
        t: "\t",
        r: "\r"
      };

    function YN(ee, Pe) {
      const Ne = ee[Pe];
      let Me = "",
        qe = !1,
        ye = Pe + 1;
      for (; ye < ee.length && ee[ye] !== Ne && ("`" === Ne || "\n" !== ee[ye]);)
        if ("\\" !== ee[ye]) "`" === Ne && "$" === ee[ye] && "{" === ee[ye + 1] && (qe = !0), qe || (Me += ee[ye]), ye++;
        else {
          var Ye;
          const Pe = null !== (Ye = ee[ye + 1]) && void 0 !== Ye ? Ye : "";
          var te;
          qe || (Me += null !== (te = yN[Pe]) && void 0 !== te ? te : Pe), ye += 2
        } return {
        end: ye + 1,
        text: Me,
        dynamic: qe
      }
    }

    function tN(ee) {
      const Pe = [],
        Ne = new Map,
        Me = [];
      let qe = 1,
        ye = 0;
      for (; ye < ee.length;) {
        const te = ee[ye];
        if ("\n" === te) qe++, ye++;
        else if ("/" === te && "/" === ee[ye + 1]) ye = ee.indexOf("\n", ye), ye = -1 === ye ? ee.length : ye;
        else if ("/" === te && "*" === ee[ye + 1]) {
          const Pe = ee.indexOf("*/", ye + 2),
            Ne = -1 === Pe ? ee.length : Pe + 2;
          qe += ee.slice(ye, Ne).split("\n").length - 1, ye = Ne
        } else if ("'" === te || '"' === te || "`" === te) {
          const {
            end: Pe
          } = YN(ee, ye);
          qe += ee.slice(ye, Pe).split("\n").length - 1, ye = Pe
        } else if ("{" === te) Me.push(ye++);
        else if ("}" === te) {
          const ee = Me.pop();
          void 0 !== ee && Ne.set(ee, ye), ye++
        } else {
          var Ye;
          qN.lastIndex = ye;
          if (!(/[\w$.]/.test(null !== (Ye = ee[ye - 1]) && void 0 !== Ye ? Ye : "") ? null : qN.exec(ee))) {
            ye++;
            continue
          }
          const Ne = qN.lastIndex,
            Me = ee[Ne],
            te = "'" === Me || '"' === Me || "`" === Me ? YN(ee, Ne).text : "";
          Pe.push({
            pos: ye,
            line: qe,
            literal: "" === te ? null : te
          }), ye = Ne
        }
      }
      return {
        code: ee,
        logCalls: Pe,
        closingBrace: Ne
      }
    }

    function lN(ee, Pe) {
      const Ne = new RegExp(`^[ \\t]*(?:export[ \\t]+)?(?:(?:const|let|var|function)[ \\t]+|globalThis[ \\t]*\\.[ \\t]*)?${Me=Pe,Me.replace(/[$.*+?^()[\]{}|\\]/g,"\\$&")}[ \\t]*(?:=(?!=)|\\()`, "gm");
      var Me;
      const qe = [...ee.matchAll(Ne)];
      if (1 !== qe.length) return;
      const {
        index: ye
      } = qe[0];
      return {
        line: ee.slice(0, ye).split("\n").length,
        index: ye,
        end: ye + qe[0][0].length
      }
    }

    function sN(ee, Pe) {
      var Ne;
      return null === (Ne = lN(ee, Pe)) || void 0 === Ne ? void 0 : Ne.line
    }

    function QN(ee, Pe) {
      const Ne = lN(ee.code, Pe);
      if (!Ne) return;
      const Me = ee.code.indexOf("\n", ee.code.indexOf("\n", Ne.end) + 1),
        qe = -1 === Me ? ee.code.length : Me;
      for (const [ye, Ye] of ee.closingBrace)
        if (ye >= Ne.end && ye < qe) return {
          from: ye,
          to: Ye
        }
    }

    function xN(ee, Pe, Ne, Me) {
      const qe = new Map;
      for (const Ye of new Set([...Me, Ne])) {
        const Pe = QN(ee, Ye);
        Pe && qe.set(Ye, Pe)
      }
      if (Ne !== xP.f && !qe.has(Ne)) return;
      const ye = ee.logCalls.filter((ee => {
        if (null !== ee.literal && !Pe.startsWith(`"${ee.literal}`)) return !1;
        for (const [Pe, Me] of qe)
          if (Pe !== Ne && ee.pos > Me.from && ee.pos < Me.to) return !1;
        return !0
      }));
      return 1 === ye.length ? ye[0].line : void 0
    }

    function RN(ee) {
      var Pe;
      const Ne = ee.runs.at(-1);
      return "pending" === (null === Ne || void 0 === Ne ? void 0 : Ne.verdict) ? null : null !== (Pe = null === Ne || void 0 === Ne ? void 0 : Ne.id) && void 0 !== Pe ? Pe : 0
    }

    function LN(ee, Pe) {
      return "notStarted" === ee.kind || "notStarted" !== (null === Pe || void 0 === Pe ? void 0 : Pe.verdict) && ("error" === ee.kind || "log" === ee.kind)
    }

    function mN(ee, Pe, Ne) {
      const Me = (0, xP.m)(ee.kind);
      return {
        line: Pe,
        kind: Me ? "error" : "log",
        anchor: Ne,
        ...void 0 !== ee.callback ? {
          callback: ee.callback
        } : {},
        text: Me ? (0, MN.c)(ee.text).text : ee.text,
        raw: ee.text,
        count: ee.count,
        lastAt: ee.lastAt,
        emptyValue: Me && /\b(?:undefined|null)\b/.test(ee.text),
        entryIds: [ee.id]
      }
    }

    function hN(ee) {
      return ("error" === ee.kind ? 2 : 0) + ("line" === ee.anchor ? 1 : 0)
    }

    function uN(ee, Pe, Ne, Me) {
      var qe;
      const ye = ee.runs.at(-1),
        Ye = null !== (qe = null === ye || void 0 === ye ? void 0 : ye.callbacks) && void 0 !== qe ? qe : [],
        te = new Map,
        le = ee => {
          const Pe = te.get(ee.line);
          te.set(ee.line, Pe ? function(ee, Pe) {
            const [Ne, Me] = hN(Pe) > hN(ee) || hN(Pe) === hN(ee) && Pe.lastAt >= ee.lastAt ? [Pe, ee] : [ee, Pe];
            return {
              ...Ne,
              count: Ne.kind === Me.kind ? Ne.count + Me.count : Ne.count,
              lastAt: Math.max(Ne.lastAt, Me.lastAt),
              entryIds: [...Ne.entryIds, ...Me.entryIds]
            }
          }(Pe, ee) : ee)
        };
      let se;
      for (const Qe of function(ee) {
          const Pe = RN(ee);
          return ee.entries.filter((ee => ee.runId === Pe))
        }(ee)) {
        if (!LN(Qe, ye) || !((0, xP.m)(Qe.kind) ? Me.errors : Me.logs)) continue;
        if (Qe.location) {
          Qe.location.path === Pe && le(mN(Qe, Qe.location.line, "line"));
          continue
        }
        const ee = Qe.codeBlock && Pe === cP.d ? xP.f : Qe.callback;
        if (void 0 === ee) continue;
        if ("log" === Qe.kind) {
          se ??= tN(Ne);
          const Pe = xN(se, Qe.text, ee, Ye);
          void 0 !== Pe && le(mN(Qe, Pe, "line"));
          continue
        }
        const qe = ee === xP.f ? void 0 : sN(Ne, ee);
        void 0 !== qe && le(mN(Qe, qe, "callback"))
      }
      return [...te.values()].sort(((ee, Pe) => ee.line - Pe.line))
    }

    function HN(ee, Pe) {
      return (0, tP.z)(HP.h.get().getCurrentLanguageCode(), `codeEditorConsoleNotes:${ee}`, Pe)
    }

    function XN(ee, Pe, Ne) {
      const Me = document.createElement(ee);
      return Me.className = Pe, Ne.appendChild(Me), Me
    }
    class dN {
      constructor(ee) {
        this.dom = document.createElement("div"), this.title = void 0, this.value = void 0, this.count = void 0, this.where = void 0, this.stale = void 0, this.raw = void 0, this.rawText = void 0, this.dom.className = "cm-codeNotePopover", this.dom.setAttribute("role", "dialog");
        const Pe = XN("div", "cm-codeNotePopoverHeader", this.dom);
        this.title = XN("strong", "cm-codeNotePopoverTitle", Pe);
        const Ne = XN("button", "cm-codeNotePopoverClose", Pe);
        Ne.type = "button", Ne.textContent = "\xd7", Ne.setAttribute("aria-label", HN("close")), Ne.addEventListener("mousedown", (ee => {
          ee.preventDefault()
        })), Ne.addEventListener("click", ee), this.value = XN("pre", "cm-codeNotePopoverValue", this.dom), this.count = XN("div", "cm-codeNotePopoverCount", this.dom), this.where = XN("div", "cm-codeNotePopoverWhere", this.dom), this.stale = XN("div", "cm-codeNotePopoverStale", this.dom), this.stale.textContent = HN("stale"), this.raw = XN("details", "cm-codeNotePopoverRaw", this.dom), XN("summary", "", this.raw).textContent = HN("raw"), this.rawText = XN("pre", "", this.raw)
      }
      show(ee) {
        var Pe;
        const Ne = "error" === ee.kind;
        this.dom.classList.toggle("cm-codeNotePopoverError", Ne), this.title.textContent = Ne ? ee.text : HN("logTitle"), this.value.hidden = Ne, this.value.textContent = Ne ? "" : ee.text, this.count.hidden = ee.count < 2, this.count.textContent = HN(Ne ? "happened" : "printed", {
          count: String(ee.count)
        }), this.where.textContent = HN(function(ee) {
          return "log" === ee.kind ? "whereLog" : "callback" === ee.anchor ? "whereCallback" : ee.emptyValue ? "whereEmpty" : "whereLine"
        }(ee), {
          callback: null !== (Pe = ee.callback) && void 0 !== Pe ? Pe : ""
        }), this.stale.hidden = !ee.stale, this.raw.hidden = !Ne || ee.raw === ee.text, this.rawText.textContent = ee.raw
      }
    }
    const VN = 3,
      FN = 250,
      SN = new WeakMap,
      ZN = We.L.define(),
      jN = We.L.define();

    function KN(ee, Pe, Ne) {
      return Pe.notes.flatMap((Me => {
        const qe = function(ee, Pe, Ne) {
          if (Ne < 1 || Ne > ee.lines) return null;
          const {
            from: Me,
            to: qe
          } = ee.line(Ne);
          return {
            pos: Pe.mapPos(Me, 1),
            stale: !1 !== Pe.touchesRange(Me, qe)
          }
        }(Pe.ran, Pe.changes, Me.line);
        return qe ? [{
          ...Me,
          path: ee,
          lineNow: Ne.lineAt(qe.pos).number,
          stale: qe.stale || Pe.lostEdits
        }] : []
      }))
    }

    function zN(ee) {
      return JSON.stringify(ee.map((ee => {
        let {
          line: Pe,
          kind: Ne,
          anchor: Me,
          count: qe,
          text: ye
        } = ee;
        return [Pe, Ne, Me, qe, ye]
      })))
    }
    class WN extends ke.q {
      constructor(ee, Pe) {
        super(), this.note = ee, this.toggle = Pe
      }
      eq(ee) {
        const [Pe, Ne] = [this.note, ee.note];
        return Pe.line === Ne.line && Pe.kind === Ne.kind && Pe.anchor === Ne.anchor && Pe.text === Ne.text && Pe.count === Ne.count && Pe.stale === Ne.stale
      }
      toDOM() {
        const {
          note: ee
        } = this, Pe = document.createElement("span");
        Pe.className = `cm-codeNoteChip cm-codeNote-${ee.kind}`, Pe.classList.toggle("cm-codeNoteSomewhere", "callback" === ee.anchor), Pe.classList.toggle("cm-codeNoteStale", ee.stale), Pe.setAttribute("role", "button"), Pe.title = ee.text;
        const Ne = document.createElement("span");
        if (Ne.className = "cm-codeNoteChipText", Ne.textContent = function(ee) {
            return "log" === ee.kind ? ee.text : (0, MN.c)(ee.raw, void 0, !1).text.replace(/^Your code hit an error: /, "")
          }(ee), Pe.appendChild(Ne), ee.count > 1) {
          const Ne = document.createElement("span");
          Ne.className = "cm-codeNoteChipCount", Ne.textContent = `\xd7${ee.count}`, Pe.appendChild(Ne)
        }
        return Pe.addEventListener("mousedown", (ee => {
          ee.preventDefault()
        })), Pe.addEventListener("click", (() => {
          this.toggle(ee.line)
        })), Pe
      }
    }
    class kN extends ke.j {
      constructor(ee) {
        super(), this.note = ee
      }
      eq(ee) {
        var Pe, Ne, Me, qe, ye, Ye;
        return (null === (Pe = this.note) || void 0 === Pe ? void 0 : Pe.kind) === (null === (Ne = ee.note) || void 0 === Ne ? void 0 : Ne.kind) && (null === (Me = this.note) || void 0 === Me ? void 0 : Me.anchor) === (null === (qe = ee.note) || void 0 === qe ? void 0 : qe.anchor) && (null === (ye = this.note) || void 0 === ye ? void 0 : ye.stale) === (null === (Ye = ee.note) || void 0 === Ye ? void 0 : Ye.stale)
      }
      toDOM() {
        const ee = document.createElement("span"),
          {
            note: Pe
          } = this;
        return ee.className = Pe ? `cm-codeNoteDot cm-codeNote-${Pe.kind}` : "cm-codeNoteDot", ee.classList.toggle("cm-codeNoteSomewhere", "callback" === (null === Pe || void 0 === Pe ? void 0 : Pe.anchor)), ee.classList.toggle("cm-codeNoteStale", !0 === (null === Pe || void 0 === Pe ? void 0 : Pe.stale)), ee
      }
    }

    function DN(ee, Pe, Ne) {
      var Me;
      if (!Pe.errors && !Pe.logs) return [];
      const qe = null !== (Me = SN.get(Ne)) && void 0 !== Me ? Me : new Map;
      SN.set(Ne, qe);
      const ye = We.M.define({
          create(Me) {
            const ye = Ne.getState(),
              Ye = RN(ye),
              te = qe.get(ee),
              le = {
                ran: Me.doc,
                changes: We.ChangeSet.empty(Me.doc.length),
                lostEdits: !1
              };
            let se = le;
            te && te.runKey === Ye && (se = te.changes.apply(te.ran).eq(Me.doc) ? te : {
              ...le,
              lostEdits: !0
            });
            const Qe = null === Ye ? [] : uN(ye, ee, se.ran.toString(), Pe),
              xe = {
                runKey: Ye,
                ran: se.ran,
                changes: se.changes,
                lostEdits: se.lostEdits,
                notes: Qe,
                openLine: null
              };
            return {
              ...xe,
              placed: KN(ee, xe, Me.doc)
            }
          },
          update(Pe, Ne) {
            let Me = Pe;
            Ne.docChanged && (Me = {
              ...Me,
              changes: Me.changes.compose(Ne.changes)
            });
            for (const ee of Ne.effects)
              if (ee.is(ZN)) {
                const {
                  runKey: Pe,
                  notes: qe
                } = ee.value, ye = Pe !== Me.runKey;
                ye && null !== Me.runKey && (Me = {
                  ...Me,
                  ran: Ne.state.doc,
                  changes: We.ChangeSet.empty(Ne.state.doc.length),
                  lostEdits: !1
                }), Me = {
                  ...Me,
                  runKey: Pe,
                  notes: qe,
                  openLine: ye ? null : Me.openLine
                }
              } else ee.is(jN) && (Me = {
                ...Me,
                openLine: ee.value
              });
            return Me === Pe ? Pe : {
              ...Me,
              placed: KN(ee, Me, Ne.state.doc)
            }
          },
          provide: ee => ke.hb.compute([ee], (Pe => {
            const {
              openLine: Ne,
              placed: Me
            } = Pe.field(ee), qe = Me.find((ee => ee.line === Ne));
            return qe ? {
              pos: Pe.doc.line(qe.lineNow).to,
              above: !1,
              create: te(qe.line)
            } : null
          }))
        }),
        Ye = new Map;

      function te(ee) {
        let Pe = Ye.get(ee);
        return Pe || (Pe = Pe => {
          const Ne = new dN((() => {
              Pe.dispatch({
                effects: jN.of(null)
              })
            })),
            Me = Pe => {
              const Me = Pe.field(ye).placed.find((Pe => Pe.line === ee));
              Me && Ne.show(Me)
            };
          return Me(Pe.state), {
            dom: Ne.dom,
            update: ee => {
              Me(ee.state)
            }
          }
        }, Ye.set(ee, Pe)), Pe
      }
      const le = ke.n.fromClass(class {
        constructor(ee) {
          this.view = ee, this.IP = void 0, this.timer = null, this.unsubscribe = void 0, this.toggle = ee => {
            const Pe = this.view.state.field(ye).openLine;
            this.view.dispatch({
              effects: jN.of(Pe === ee ? null : ee)
            })
          }, this.IP = this.chips(), this.unsubscribe = Ne.subscribe((() => {
            this.schedule()
          }))
        }
        update(Pe) {
          const Ne = Pe.state.field(ye);
          (Pe.docChanged || Pe.viewportChanged || Pe.startState.field(ye) !== Ne) && (this.IP = this.chips()), Pe.docChanged && this.schedule(), qe.set(ee, Ne)
        }
        destroy() {
          var ee;
          window.clearTimeout(null !== (ee = this.timer) && void 0 !== ee ? ee : void 0), this.unsubscribe()
        }
        chips() {
          const {
            state: ee
          } = this.view, Pe = [... function(ee, Pe, Ne) {
            const Me = ee.filter(Pe).sort(((ee, Pe) => hN(Pe) - hN(ee) || ee.line - Pe.line));
            return new Set(Me.slice(0, Ne))
          }(ee.field(ye).placed, (Pe => {
            const {
              from: Ne,
              to: Me
            } = ee.doc.line(Pe.lineNow);
            return this.view.pNe.some((ee => ee.from <= Me && ee.to >= Ne))
          }), VN)].map((Pe => ke.c.widget({
            widget: new WN(Pe, this.toggle),
            side: 1
          }).range(ee.doc.line(Pe.lineNow).to)));
          return ke.c.set(Pe, !0)
        }
        schedule() {
          null === this.timer && (this.timer = window.setTimeout((() => {
            this.timer = null, this.refresh()
          }), FN))
        }
        refresh() {
          const Me = Ne.getState(),
            qe = RN(Me),
            Ye = this.view.state.field(ye),
            te = qe !== Ye.runKey && null !== Ye.runKey ? this.view.state.doc : Ye.ran,
            le = null === qe ? [] : uN(Me, ee, te.toString(), Pe);
          qe === Ye.runKey && zN(le) === zN(Ye.notes) || this.view.dispatch({
            effects: ZN.of({
              runKey: qe,
              notes: le
            })
          })
        }
      }, {
        provide: ee => ke.i.IP.of((Pe => {
          var Ne, Me;
          return null !== (Ne = null === (Me = Pe.plugin(ee)) || void 0 === Me ? void 0 : Me.IP) && void 0 !== Ne ? Ne : ke.c.none
        }))
      });
      return [ye, le, (0, ke.D)({
        class: "cm-codeNotesGutter",
        markers: ee => {
          const {
            doc: Pe
          } = ee.state, Ne = ee.state.field(ye).placed.map((ee => new kN(ee).range(Pe.line(ee.lineNow).from)));
          return We.H.of(Ne, !0)
        },
        initialSpacer: () => new kN(null),
        domEventHandlers: {
          mousedown: (ee, Pe, Ne) => {
            const Me = ((ee, Pe) => {
              const {
                placed: Ne,
                openLine: Me
              } = ee.state.field(ye), qe = Ne.find((ee => ee.lineNow === Pe));
              return !!qe && (ee.dispatch({
                effects: jN.of(Me === qe.line ? null : qe.line)
              }), !0)
            })(ee, ee.state.doc.lineAt(Pe.from).number);
            return Me && Ne.preventDefault(), Me
          }
        }
      })]
    }
    var JN = Ne(42242);

    function vN(ee, Pe, Ne) {
      const Me = Ne || "\n",
        qe = ee.getSourceFile(Pe);
      (null === qe || void 0 === qe ? void 0 : qe.text) !== Me && (qe && ee.deleteFile(Pe), ee.createFile(Pe, Me))
    }
    const pN = new WeakMap;

    function AN(ee, Pe) {
      let Ne;
      const Me = new Map;
      return qe => {
        var ye, Ye, te;
        null === (ye = Ne) || void 0 === ye || ye.disconnect(), Ne = new UN;
        const le = Ne.whenVisible,
          se = ee.languageService.getCompletionsAtPosition(Pe, qe.pos, {}),
          Qe = ee.getSourceFile(Pe);
        if (!se) return {
          from: qe.pos,
          options: []
        };
        let xe = null !== (Ye = null === (te = se.optionalReplacementSpan) || void 0 === te ? void 0 : te.start) && void 0 !== Ye ? Ye : qe.pos;
        if (!se.optionalReplacementSpan) {
          const ee = qe.state.doc.sliceString(0, qe.pos);
          for (; xe > 0 && /[\w$]/.test(ee[xe - 1]);) xe--
        }
        const Re = se.entries.filter((ee => ee.kind !== he().ScriptElementKind.warning));
        return {
          from: xe,
          options: Re.map((Ne => {
            var ye, Ye, te, se;
            const Re = null !== (ye = null === (Ye = Ne.replacementSpan) || void 0 === Ye ? void 0 : Ye.start) && void 0 !== ye ? ye : xe,
              Le = Ne.replacementSpan ? Ne.replacementSpan.start + Ne.replacementSpan.length : qe.pos,
              me = null !== (te = Ne.insertText) && void 0 !== te ? te : Ne.name;
            let ue;
            const He = () => (ue || ee.getSourceFile(Pe) !== Qe || (ue = ee.languageService.getCompletionEntryDetails(Pe, qe.pos, Ne.name, {}, Ne.source, {}, Ne.data)), ue),
              Xe = {
                label: Ne.name,
                info: () => {
                  var ee;
                  const Pe = he().displayPartsToString(null === (ee = He()) || void 0 === ee ? void 0 : ee.documentation);
                  return Pe ? document.createTextNode(Pe) : null
                },
                apply: ee => {
                  ee.dispatch({
                    changes: {
                      from: Re,
                      to: Le,
                      insert: me
                    },
                    selection: {
                      anchor: Re + me.length
                    }
                  })
                }
              };
            return pN.set(Xe, {
              details: He,
              whenVisible: le,
              knownType: Me,
              typeKey: `${Ne.name}\0${null!==(se=Ne.source)&&void 0!==se?se:""}`
            }), Xe
          }))
        }
      }
    }
    const nN = {
      position: 80,
      render(ee) {
        const Pe = pN.get(ee);
        if (!Pe) return null;
        const Ne = document.createElement("span");
        return Ne.className = "cm-completionDetail", Ne.textContent = Pe.knownType.get(Pe.typeKey) || "\xa0", Pe.whenVisible(Ne, (() => {
          const ee = Pe.details();
          if (ee) {
            const Me = he().displayPartsToString(ee.displayParts);
            Pe.knownType.set(Pe.typeKey, Me), Ne.textContent = Me || "\xa0"
          }
        })), Ne
      }
    };
    class UN {
      constructor() {
        this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((ee => {
          for (const Me of ee) {
            var Pe, Ne;
            if (Me.isIntersecting) null === (Pe = this.observer) || void 0 === Pe || Pe.unobserve(Me.target), null === (Ne = this.callbacks.get(Me.target)) || void 0 === Ne || Ne()
          }
        })), this.whenVisible = (ee, Pe) => {
          this.observer ? (this.callbacks.set(ee, Pe), this.observer.observe(ee)) : Pe()
        }
      }
      disconnect() {
        var ee;
        null === (ee = this.observer) || void 0 === ee || ee.disconnect()
      }
    }
    var wN = Ne(1411);
    const EN = new Set(["(", "{", "[", "<"]),
      TN = new Set([")", "}", "]", ">"]),
      oN = {
        text: "var(--codeTooltipText, white)",
        parameterName: "var(--codeTooltipParameterName, orange)",
        parameter: "var(--codeTooltipParameter, cyan)",
        suffix: "var(--codeTooltipSuffix, pink)",
        docs: "var(--codeTooltipDocs, gray)"
      };

    function gN(ee) {
      let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;

      function Ne(ee, Pe) {
        let Ne = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Me = [];
        for (const qe of ee) {
          let ee;
          ee = "punctuation" === qe.kind ? oN.text : "parameterName" === qe.kind ? oN.parameterName : Pe, Me.push({
            str: qe.text,
            style: {
              color: ee,
              opacity: Ne ? .5 : void 0
            }
          })
        }
        return Me
      }
      const Me = [];
      if (Me.push(...Ne(ee.prefixDisplayParts, oN.text)), ee.parameters.length > 0) {
        Me.push("\n");
        for (let qe = 0; qe < ee.parameters.length; qe++) {
          const ye = ee.parameters[qe];
          Me.push("\t"), Me.push(...Ne(ye.displayParts, oN.parameter, null !== Pe && qe !== Pe)), Me.push("\n")
        }
      }
      return Me.push(...Ne(ee.suffixDisplayParts, oN.suffix)), ee.documentation && (Me.push("\n\n"), Me.push(...Ne(ee.documentation, oN.docs))), Me
    }
    var GN = function(ee) {
      return ee[ee.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", ee[ee.DuplicateIdentifier = 2300] = "DuplicateIdentifier", ee
    }(GN || {});
    const rN = new Set([GN.DuplicateIdentifier]),
      BN = new Set([GN.VariableDefinedElsewhere]),
      CN = new Set([]),
      fN = "/index.js";

    function IN(ee) {
      return "/" + ee
    }

    function iN(ee) {
      return !!ee && ((0, Fe.r)(ee) || (0, Fe.n)(ee))
    }

    function ON(ee, Pe, Ne) {
      return () => {
        let Me = [...Pe.languageService.getSemanticDiagnostics(Ne), ...Pe.languageService.getSyntacticDiagnostics(Ne)];
        return Me = Me.filter((ee => !(0, je.B)(ee.start) && !(0, je.B)(ee.length) && !rN.has(ee.code))), ee || (Me = Me.filter((ee => !BN.has(ee.code)))), Me.map((ee => ({
          from: ee.start,
          to: ee.start + ee.length,
          message: "string" === typeof ee.messageText ? ee.messageText : ee.messageText.messageText,
          severity: CN.has(ee.code) ? "warning" : "error"
        })))
      }
    }

    function cN(ee) {
      return Pe => {
        const Ne = document.createElement("div");
        Ne.className = "CodeEditorTooltip";
        let Me = !1;
        return queueMicrotask((() => {
          Me || (te.render((0, wN.jsx)(Re.b, {
            text: ee
          }), Ne), Pe.requestMeasure())
        })), {
          dom: Ne,
          destroy() {
            Me = !0, queueMicrotask((() => {
              te.unmountComponentAtNode(Ne)
            }))
          }
        }
      }
    }

    function aN(ee, Pe, Ne) {
      return Me => {
        var qe;
        if (!Pe) return [];
        const ye = null === (qe = Me.selection.FR[0]) || void 0 === qe ? void 0 : qe.head;
        if (void 0 === ye) return [];
        const Ye = ee.languageService.getSignatureHelpItems(Ne, ye, {});
        if (!Ye || !Ye.items.length) return [];
        const te = Ye.applicableSpan.start - Ye.items[0].prefixDisplayParts.map((ee => ee.text)).join("").length,
          le = Ye.applicableSpan.start,
          se = Me.doc.lineAt(ye),
          Qe = se.from,
          xe = Math.min(se.to, ye);
        let Re, Le;
        return te < Qe ? (Re = Qe, Le = xe) : (Re = te, Le = le), [{
          pos: Re,
          end: Le,
          above: !1,
          create: cN(gN(Ye.items[0], Ye.argumentIndex))
        }]
      }
    }

    function bN(ee, Pe) {
      return (Ne, Me, qe) => {
        const ye = ee.languageService.getQuickInfoAtPosition(Pe, Me);
        if (!ye) return [];
        const Ye = ye.textSpan.start,
          te = ye.textSpan.start + ye.textSpan.length;
        if (Me < Ye || Me >= te) return [];
        if (ye.kind === he().ScriptElementKind.memberFunctionElement || ye.kind === he().ScriptElementKind.variableElement && "declare" === ye.kindModifiers) {
          const ee = ye.displayParts.findIndex((ee => "space" === ee.kind)); - 1 !== ee && (ye.displayParts = ye.displayParts.slice(ee));
          const Pe = {
              prefixDisplayParts: [],
              parameters: [],
              suffixDisplayParts: [],
              documentation: []
            },
            Ne = ye.displayParts.findIndex((ee => "punctuation" === ee.kind && "(" === ee.text)); - 1 !== Ne && (Pe.prefixDisplayParts = ye.displayParts.slice(0, Ne + 1), ye.displayParts = ye.displayParts.slice(Ne + 1));
          const Me = ye.displayParts.findLastIndex((ee => "punctuation" === ee.kind && ")" === ee.text)); - 1 !== Me && (Pe.suffixDisplayParts = ye.displayParts.slice(Me), ye.displayParts = ye.displayParts.slice(0, Me));
          let qe = 0,
            le = [];
          for (const Ye of ye.displayParts)
            if (EN.has(Ye.text) ? qe++ : TN.has(Ye.text) && qe--, "lineBreak" !== Ye.kind) {
              if ("space" === Ye.kind) {
                if (0 === le.length) continue;
                le.push({
                  kind: "space",
                  text: " "
                })
              } else le.push(Ye);
              0 === qe && "," === Ye.text && (Pe.parameters.push({
                displayParts: le
              }), le = [])
            } return le.length > 0 && Pe.parameters.push({
            displayParts: le
          }), Pe.documentation = ye.documentation, [{
            pos: Ye,
            end: te,
            above: !0,
            create: cN(gN(Pe))
          }]
        }
        const le = [];
        for (const ee of ye.displayParts) le.push({
          str: ee.text,
          style: {
            color: oN.text
          }
        });
        if (ye.documentation) {
          le.push("\n\n");
          for (const ee of ye.documentation) le.push({
            str: ee.text,
            style: {
              color: oN.docs
            }
          })
        }
        return [{
          pos: Ye,
          end: te,
          above: !0,
          create: cN(le)
        }]
      }
    }
    const eM = {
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
      semicolons: he().SemicolonPreference.Insert
    };
    const PM = ye.g.define(),
      NM = {
        lineNumbers: !0,
        tabSize: 4
      };

    function MM(ee) {
      let {
        isLobbyCode: Pe,
        code: Ne,
        onChange: te,
        canEditCode: Re,
        setTemporaryMessage: me,
        onEscape: je,
        showTooltips: Ce,
        lightMode: fe,
        collabState: ie,
        onRemoteDocChange: Oe,
        files: ce,
        activePath: ae,
        pluginName: eP,
        pluginFile: PP,
        pluginSource: NP,
        setActiveDocReplacer: qP,
        showAiHints: YP,
        canAiChangeCode: tP = Re,
        consoleStore: sP
      } = ee;
      const [QP, xP] = (0, Ye.useState)(null), RP = null === ie || void 0 === ie ? void 0 : ie.version, LP = null === ie || void 0 === ie ? void 0 : ie.clientID, mP = (0, Ye.useRef)({
        isLobbyCode: Pe,
        files: ce,
        code: Ne,
        activePath: ae
      }), hP = (0, Ye.useRef)(Oe);
      hP.current = Oe;
      const uP = (0, Ye.useRef)(null),
        HP = (0, Ye.useRef)(ie);
      HP.current = ie;
      const VP = (0, Ye.useRef)(null),
        FP = (0, Ye.useRef)(null),
        SP = (0, Ye.useRef)(null),
        ZP = (0, Ye.useRef)(je);
      ZP.current = je;
      const jP = (0, Ye.useRef)(Ne);
      jP.current = Ne;
      const KP = (0, Ye.useRef)(NP);
      KP.current = NP;
      const [zP] = (0, JN.C)(JN.p), [WP] = (0, JN.C)(JN.x), [DP] = (0, JN.C)(JN.A), pP = function(ee, Pe, Ne, Me) {
        return Ne ? `/plugin-preview/${Ne}/${null!==Me&&void 0!==Me?Me:"index.ts"}` : ee ? IN(null !== Pe && void 0 !== Pe ? Pe : Ve.c) : fN
      }(Pe, ae, eP, PP);
      (0, Ye.useEffect)((() => {
        !async function() {
          const {
            isLobbyCode: ee,
            files: Pe,
            code: Ne,
            activePath: Me
          } = mP.current, qe = {
            allowJs: !0,
            checkJs: !1,
            noLib: !0,
            strict: !1,
            module: he().ModuleKind.ESNext,
            moduleResolution: he().ModuleResolutionKind.Bundler,
            target: he().ScriptTarget.ES2015,
            paths: {
              "@bloxd": ["/node_modules/@bloxd/index.d.ts"],
              ...Object.fromEntries(Object.values(de.f).map((ee => [ee.specifier, [ee.typesVfsPath]])))
            }
          }, ye = new Map, Ye = [];
          if (ee) {
            const ee = null !== Pe && void 0 !== Pe ? Pe : {
              [Ve.c]: Ne || "\n"
            };
            for (const [Pe, Ne] of Object.entries(ee)) {
              const ee = IN(Pe);
              ye.set(ee, Ne || "\n"), Ye.push(ee)
            }
            const qe = IN(null !== Me && void 0 !== Me ? Me : Ve.c);
            ye.has(qe) ? ye.set(qe, Ne || "\n") : (ye.set(qe, Ne || "\n"), Ye.push(qe)), ye.set("/node_modules/@bloxd/index.d.ts", Qe.default), Ye.push("/node_modules/@bloxd/index.d.ts");
            for (const Pe of Object.values(de.f)) {
              ye.set(Pe.typesVfsPath, Pe.types), Ye.push(Pe.typesVfsPath);
              for (const [ee, Ne] of Object.entries(Pe.files)) {
                const Me = `/plugin-preview/${Pe.name}/${ee}`;
                ye.set(Me, Ne || "\n"), Ye.push(Me)
              }
            }
          } else ye.set(fN, Ne || "\n"), Ye.push(fN);
          ye.set("/globals.d.ts", ee ? se.d : le.e), ye.set("/lib.d.ts", xe.c), Ye.push("/globals.d.ts", "/lib.d.ts");
          const te = Le.e(ye),
            Re = Le.i(te, Ye, he(), qe);
          xP({
            eR: Re,
            fsMap: ye
          })
        }()
      }), []), (0, Ye.useEffect)((() => {
        var ee, Me;
        if (!QP || !Pe) return;
        const {
          eR: qe,
          fsMap: ye
        } = QP;
        if (function(ee, Pe, Ne) {
            const Me = new Set;
            for (const [qe, ye] of Object.entries(Ne)) {
              const Ne = IN(qe);
              Me.add(Ne);
              const Ye = ye || "\n";
              Pe.get(Ne) !== Ye && (Pe.set(Ne, Ye), vN(ee, Ne, Ye))
            }
            for (const qe of [...Pe.keys()]) "/globals.d.ts" === qe || "/lib.d.ts" === qe || qe.startsWith("/node_modules/") || qe.startsWith("/plugin-preview/") || Me.has(qe) || (Pe.delete(qe), ee.getSourceFile(qe) && ee.deleteFile(qe))
          }(qe, ye, null !== ce && void 0 !== ce ? ce : {
            [Ve.c]: Ne || "\n"
          }), eP) return void vN(qe, pP, NP || "\n");
        const Ye = null !== (ee = null === (Me = uP.current) || void 0 === Me ? void 0 : Me.state.doc.toString()) && void 0 !== ee ? ee : Ne;
        vN(qe, pP, Ye || "\n")
      }), [ce, ae, QP, eP, NP, pP, Ne, Pe]), (0, Ye.useEffect)((() => {
        if (!QP) return;
        const {
          eR: ee
        } = QP;
        vN(ee, pP, (eP ? NP : Ne) || "\n")
      }), [Ne, eP, NP, pP, QP]), (0, Ye.useEffect)((() => () => {
        FP.current && (FP.current(), FP.current = null)
      }), []), (0, Ye.useEffect)((() => (qP(((ee, Pe) => {
        if (eP) return !1;
        const Ne = uP.current,
          Me = HP.current,
          qe = Me ? (0, Fe.A)(Me.docKey) : null;
        if (!Ne || !Me || VP.current !== Me.clientID || ee !== qe) return !1;
        const ye = Ne.state.doc.toString();
        return ye !== Pe && Ne.dispatch({
          changes: {
            from: 0,
            to: ye.length,
            insert: Pe
          }
        }), !0
      })), () => {
        uP.current = null, VP.current = null, qP(null)
      })), [qP, eP]);
      const AP = Pe ? eP ? null : null !== ae && void 0 !== ae ? ae : Ve.c : cP.d,
        nP = yP(uP, AP);
      lP(uP, me), (0, Ze.i)("FormatCode", (() => {
        if (!QP || !uP.current || eP) return;
        const {
          eR: ee,
          fsMap: Ne
        } = QP, Me = ee.getSourceFile(pP).getFullText();
        let qe = 0;
        if (Pe && ce)
          for (const [Pe, te] of Object.entries(ce)) Pe !== (null !== ae && void 0 !== ae ? ae : Ve.c) && (qe += te.length);
        const ye = function(ee, Pe, Ne, Me, qe) {
          const ye = ee.languageService.getFormattingEditsForDocument(Me, eM);
          if (!ye.length) return Ke.e.error("Code is already formatted.");
          ye.sort(((ee, Pe) => Pe.span.start - ee.span.start));
          let Ye = ee.getSourceFile(Me).getFullText();
          for (const te of ye) Ye = Ye.slice(0, te.span.start) + te.ft + Ye.slice(te.span.start + te.span.length);
          return Ye !== (Ne ? (0, Se.m)(Ye, qe) : (0, Se.l)(Ye)) ? Ke.e.error("Formatting the code will go beyond the character limit.") : Ke.e.value(Ye)
        }(ee, 0, Pe, pP, qe);
        if (ye.isError()) return void me({
          message: ye.asError().message,
          type: "warning"
        });
        const Ye = ye.getValue();
        Ye && (uP.current.dispatch({
          changes: {
            from: 0,
            to: Me.length,
            insert: Ye
          },
          selection: {
            anchor: Ye.length
          }
        }), vN(ee, pP, Ye), te(Ye))
      }));
      const UP = (0, Ye.useMemo)((() => {
        if (!QP) return [];
        const {
          eR: ee,
          fsMap: Ne
        } = QP;
        ! function(ee, Pe, Ne, Me) {
          if (ee.getSourceFile(Ne)) return;
          const qe = Me || "\n";
          Pe.set(Ne, qe), ee.createFile(Ne, qe)
        }(ee, Ne, pP, (eP ? KP.current : jP.current) || "\n");
        const Ye = Pe && iN(eP ? null !== PP && void 0 !== PP ? PP : "index.ts" : ae),
          te = [(0, qe.c)({
            jsx: !1,
            typescript: Ye
          }), ye.d.highest(ye.b.domEventHandlers({
            keydown: ee => (ee.stopPropagation(), !1)
          })), ye.d.lowest(ye.b.domEventHandlers({
            keydown: ee => "Escape" === ee.key && (ZP.current(), !0)
          })), (0, Me.d)({
            override: [AN(ee, pP)],
            addToOptions: [nN]
          }), ke.n.fromClass(class {
            constructor(ee) {
              this.view = ee, this.timeout = null, this.scheduleParse()
            }
            update(ee) {
              (ee.docChanged || ee.viewportChanged) && this.scheduleParse()
            }
            destroy() {
              null !== this.timeout && (clearTimeout(this.timeout), this.timeout = null)
            }
            scheduleParse() {
              null === this.timeout && (this.timeout = setTimeout((() => {
                this.timeout = null;
                const ee = this.view.viewport.to;
                (0, Ee.lb)(this.view.state, ee) || (0, Ee.K)(this.view, ee, Te) || this.scheduleParse()
              }), oe))
            }
          }), ...be, ...MP, ye.b.lineWrapping, ye.h.define({
            create: aN(ee, Ce, pP),
            update(Pe, Ne) {
              const Me = Ne.effects.some((ee => ee.is(PM)));
              return Ne.docChanged || Ne.selection || Me ? (vN(ee, pP, Ne.state.doc.toString()), aN(ee, Ce, pP)(Ne.state)) : Pe
            },
            provide: ee => ye.p.computeN([ee], (Pe => Pe.field(ee)))
          }), (0, ye.o)(bN(ee, pP)), (0, He.c)(ON(Pe, ee, pP)), ye.j.fromClass(class {
            constructor(ee) {
              this.view = ee, this.searchPanel = null
            }
            update(ee) {
              const Pe = ee.view.dom.querySelector(".cm-search");
              if (Pe !== this.searchPanel) {
                if (this.searchPanel = Pe, !this.searchPanel) return;
                this.searchPanel.addEventListener("keydown", (ee => {
                  "Escape" === ee.key && (0, ue.c)(this.view), ee.stopPropagation()
                }))
              }
            }
          })];
        var le;
        Pe && !eP && DP && te.push((le = {
          source: Ae.d,
          now: Date.now,
          translate: XP,
          plainWords: dP
        }, [kP.init((() => JP(le))), vP(le), wP(le)])), YP && !eP && te.push(NN(Pe ? null !== ae && void 0 !== ae ? ae : Ve.c : cP.d, tP)), sP && !eP && te.push(DN(Pe ? null !== ae && void 0 !== ae ? ae : Ve.c : cP.d, {
          errors: zP,
          logs: WP
        }, sP));
        const se = HP.current;
        if (se && !eP) {
          te.push(... function(ee, Pe, Ne, Me, qe) {
            let ye = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const Ye = (0, Fe.A)(Ne),
              te = ke.n.fromClass(class {
                constructor(ee) {
                  this.view = ee, this.pushing = !1, this.pushTimeout = null, this.pushDelayTimeout = null, this.cursorTimeout = null, this.lastPushTime = 0, this.pulling = !1, this.pullPending = !1, this.lastCursorSent = 0, this.destroyed = !1, this.subToken = void 0, this.queuedRuns = [], this.runToken = void 0, this.subToken = ve.l.subscribe("codeCollab", (ee => {
                    ee.docKey === Ye && ee.type === Fe.i.Updates && (ee.updates ? this.applyUpdates(ee.updates) : this.pull())
                  })), this.runToken = ve.l.subscribe("codeCollabRun", (ee => {
                    ee.docKey === Ye && (this.queuedRuns.push({
                      runId: ee.runId,
                      queuedAt: Date.now()
                    }), this.sendRuns())
                  })), this.pull()
                }
                sendRuns() {
                  if ((0, ze.k)(this.view.state).length > 0) return;
                  const ee = Date.now() - Ae.c / 2;
                  for (const {
                      runId: Pe,
                      queuedAt: Ne
                    }
                    of this.queuedRuns) Ne >= ee && De.gameBridge.send("sendCodeCollab", {
                    Aq: Fe.e.Run,
                    nq: Ye,
                    Uq: Pe
                  });
                  this.queuedRuns = []
                }
                applyUpdates(ee) {
                  const Pe = JSON.parse(ee).map((ee => ({
                    clientID: ee.clientID,
                    changes: We.ChangeSet.fromJSON(ee.changes)
                  })));
                  Pe.length > 0 && (this.view.dispatch((0, ze.g)(this.view.state, Pe)), qe && qe(this.view.state.doc.toString())), this.clearPushState(), this.push(), this.sendRuns()
                }
                clearPushState() {
                  this.pushing = !1, this.pushTimeout && (clearTimeout(this.pushTimeout), this.pushTimeout = null), this.pushDelayTimeout && (clearTimeout(this.pushDelayTimeout), this.pushDelayTimeout = null)
                }
                update(ee) {
                  ye && (ee.docChanged && this.push(), this.sendCursor())
                }
                push() {
                  const ee = (0, ze.k)(this.view.state);
                  if (this.pushing || !ee.length) return;
                  const Pe = Date.now() - this.lastPushTime;
                  if (Pe < we) return void(this.pushDelayTimeout || (this.pushDelayTimeout = setTimeout((() => {
                    this.pushDelayTimeout = null, this.push()
                  }), we - Pe)));
                  this.pushing = !0, this.lastPushTime = Date.now(), this.pushTimeout = setTimeout((() => {
                    this.clearPushState(), this.push()
                  }), ne);
                  const Ne = (0, ze.e)(this.view.state),
                    qe = ee.map((ee => ({
                      clientID: ee.clientID,
                      changes: ee.changes.toJSON()
                    }))),
                    ye = JSON.stringify(qe);
                  ye.length <= Fe.j ? De.gameBridge.send("sendCodeCollab", {
                    Aq: Fe.e.Push,
                    nq: Ye,
                    Uq: Ne,
                    Tq: ye
                  }) : (0, pe.postJsonWithMetricsCookiesAndJsonResponse)(`${Me.gsUrl}/code/collab-push`, Je.k["collab-push"].toBuffer({
                    gameNameWithVariation: Me.gameNameWithVariation,
                    lobbyName: Me.lobbyName,
                    docKey: Ye,
                    version: Ne,
                    updates: ye
                  }), {
                    retries: 0
                  }).catch((ee => {
                    console.error("[CodeCollab] HTTP push failed", ee)
                  }))
                }
                pull() {
                  if (this.destroyed) return;
                  if (this.pulling) return void(this.pullPending = !0);
                  this.pulling = !0, this.pullPending = !1;
                  const ee = (0, ze.e)(this.view.state);
                  (0, pe.postJsonWithMetricsCookiesAndJsonResponse)(`${Me.gsUrl}/code/collab-pull`, Je.k["collab-pull"].toBuffer({
                    gameNameWithVariation: Me.gameNameWithVariation,
                    lobbyName: Me.lobbyName,
                    docKey: Ye,
                    fromVersion: ee
                  }), {
                    retries: 1
                  }).then((ee => {
                    this.destroyed || (ee.fullDoc ? ve.l.Dx("codeCollabRejoin", {
                      docKey: Ye,
                      doc: ee.fullDoc,
                      version: ee.version
                    }) : this.applyUpdates(ee.updates))
                  })).catch((ee => {
                    console.error("[CodeCollab] Pull failed", ee)
                  })).finally((() => {
                    this.pulling = !1, this.pullPending && this.pull()
                  }))
                }
                sendCursor() {
                  const ee = Date.now();
                  if (ee - this.lastCursorSent < Ue) return void(this.cursorTimeout || (this.cursorTimeout = setTimeout((() => {
                    this.cursorTimeout = null, this.sendCursor()
                  }), Ue)));
                  this.lastCursorSent = ee;
                  const Pe = this.view.state.selection.main;
                  De.gameBridge.send("sendCodeCollab", {
                    Aq: Fe.e.Cursor,
                    nq: Ye,
                    rq: Pe.anchor,
                    Bq: Pe.head
                  })
                }
                destroy() {
                  this.destroyed = !0, ve.l.unsubscribe(this.subToken), ve.l.unsubscribe(this.runToken), this.clearPushState(), this.cursorTimeout && clearTimeout(this.cursorTimeout)
                }
              });
            return [(0, ze.c)({
              startVersion: ee,
              clientID: Pe
            }), te]
          }(RP, LP, se.docKey, se.httpConfig, (ee => {
            var Pe;
            null === (Pe = hP.current) || void 0 === Pe || Pe.call(hP, ee)
          }), Re));
          const ee = function(ee, Pe) {
            const Ne = (0, Fe.A)(ee);
            return {
              extensions: [Ie],
              connect(ee) {
                if (Pe) {
                  const Ne = Pe.map((ee => Ge.of({
                    playerId: ee.playerId,
                    playerName: ee.playerName,
                    colour: ee.colour,
                    anchor: ee.anchor,
                    head: ee.head,
                    lastMoved: Date.now()
                  })));
                  Ne.length > 0 && ee.dispatch({
                    effects: Ne
                  })
                }
                const Me = ve.l.subscribe("codeCollab", (Pe => {
                    if (Pe.docKey === Ne)
                      if (Pe.type === Fe.i.RemoteCursor) ee.dispatch({
                        effects: Ge.of({
                          playerId: Pe.playerId,
                          playerName: Pe.playerName,
                          colour: Pe.colour,
                          anchor: Pe.anchor,
                          head: Pe.head,
                          lastMoved: Date.now()
                        })
                      });
                      else if (Pe.type === Fe.i.Presence) {
                      const Ne = JSON.parse(Pe.peers),
                        Me = new Set(Ne.map((ee => ee.playerId))),
                        qe = ee.state.field(Ie),
                        ye = [];
                      for (const [ee] of qe.cursors) Me.has(ee) || ye.push(re.of(ee));
                      ye.length > 0 && ee.dispatch({
                        effects: ye
                      })
                    }
                  })),
                  qe = setInterval((() => {
                    ee.dom.isConnected ? ee.dispatch({
                      effects: Be.of(Date.now())
                    }) : clearInterval(qe)
                  }), ge);
                return () => {
                  ve.l.unsubscribe(Me), clearInterval(qe)
                }
              }
            }
          }(se.docKey, se.existingCursors);
          te.push(...ee.extensions), SP.current = ee.connect
        } else SP.current = null;
        return te
      }), [Pe, QP, Ce, RP, LP, pP, ae, eP, PP, Re, YP, tP, zP, WP, DP, sP]);
      if (!QP || !ie && !eP) return (0, wN.jsx)("div", {
        className: "CodeEditorContent",
        children: (0, wN.jsx)(Xe.b, {})
      });
      const EP = eP ? `plugin-${eP}-${null!==PP&&void 0!==PP?PP:"index.ts"}` : ie ? `collab-${ie.clientID}` : `local-${Pe}`;
      return (0, wN.jsx)(ye.m, {
        value: eP ? null !== NP && void 0 !== NP ? NP : "" : Ne,
        onChange: te,
        extensions: UP,
        className: "CodeEditorContent",
        theme: fe ? OP : "dark",
        editable: Re && !eP,
        basicSetup: NM,
        onCreateEditor: ee => {
          var Pe;
          uP.current = ee, VP.current = null !== (Pe = null === ie || void 0 === ie ? void 0 : ie.clientID) && void 0 !== Pe ? Pe : null, nP(ee), FP.current && FP.current(), SP.current && (FP.current = SP.current(ee))
        }
      }, EP)
    }
  }
};
Object.freeze(modules);
for (const ee in modules) Object.freeze(modules[ee]);