export const id = 612;
export const ids = [612];
export const modules = {
  53721: (tt, jt, bt) => {
    bt.r(jt), bt.d(jt, {
      default: () => Fj
    });
    var dt = bt(53725),
      qt = bt(53752),
      Kt = bt(53758),
      Wt = bt(44),
      Dt = bt(64),
      Qt = bt(53774),
      Ct = bt(53780),
      Jt = bt(5562),
      Vt = bt(53788),
      pt = bt(2037),
      It = bt(53796),
      Tt = bt(53809),
      nt = bt.n(Tt),
      ot = bt(53762),
      rt = bt(53769),
      it = bt(1427),
      Rt = bt(38303),
      zt = bt(1261),
      lt = bt(3361),
      Bt = bt(37689),
      Yt = bt(1539),
      Nt = bt(645),
      vt = bt(1265),
      Ot = bt(53848),
      St = bt(53731),
      Mt = bt(53733),
      Ht = bt(2063),
      ct = bt(2470),
      st = bt(19),
      mt = bt(1145);
    const et = 1e4,
      Ut = 250,
      Gt = 250;
    var xt = bt(53746);
    const ht = 50,
      Zt = 100;
    const Pt = 2e3,
      ut = St.B.define(),
      gt = St.B.define(),
      Xt = St.B.define();
    class Et extends Mt.o {
      constructor(tt, jt, bt) {
        super(), this.colour = tt, this.playerName = jt, this.showName = bt
      }
      toDOM() {
        const tt = document.createElement("span");
        tt.className = "cm-remote-cursor-wrapper", tt.style.borderLeftColor = this.colour;
        const jt = document.createElement("span");
        if (jt.className = "cm-remote-cursor", jt.style.borderLeftColor = this.colour, tt.appendChild(jt), this.showName) {
          const jt = document.createElement("span");
          jt.className = "cm-remote-cursor-name", jt.style.backgroundColor = this.colour, jt.textContent = this.playerName, tt.appendChild(jt)
        }
        return tt
      }
      eq(tt) {
        return this.colour === tt.colour && this.playerName === tt.playerName && this.showName === tt.showName
      }
      get estimatedHeight() {
        return -1
      }
      ignoreEvent() {
        return !0
      }
    }

    function Ft(tt, jt) {
      const bt = [],
        dt = [];
      for (const [, Wt] of tt) {
        const tt = jt - Wt.lastMoved < Pt;
        if (bt.push({
            pos: Wt.head,
            decoration: Mt.d.widget({
              widget: new Et(Wt.colour, Wt.playerName, tt),
              side: 1
            })
          }), Wt.anchor !== Wt.head) {
          const tt = Math.min(Wt.anchor, Wt.head),
            jt = Math.max(Wt.anchor, Wt.head);
          dt.push({
            from: tt,
            to: jt,
            decoration: Mt.d.mark({
              class: "cm-remote-selection",
              attributes: {
                style: `background-color: ${Wt.colour}33`
              }
            })
          })
        }
      }
      const qt = new St.q,
        Kt = [];
      for (const Wt of bt) Kt.push({
        bias: 1,
        deco: Wt.decoration,
        from: Wt.pos,
        to: Wt.pos
      });
      for (const Wt of dt) Kt.push({
        bias: 0,
        deco: Wt.decoration,
        from: Wt.from,
        to: Wt.to
      });
      Kt.sort(((tt, jt) => tt.from - jt.from || tt.deco.startSide - jt.deco.startSide || tt.bias - jt.bias));
      for (const Wt of Kt) qt.add(Wt.from, Wt.to, Wt.deco);
      return qt.finish()
    }
    const yt = St.F.define({
      create: () => ({
        cursors: new Map,
        Yd: Mt.d.none
      }),
      update(tt, jt) {
        let bt = tt.cursors,
          dt = !1;
        if (jt.docChanged) {
          const tt = new Map;
          for (const [dt, qt] of bt) tt.set(dt, {
            ...qt,
            anchor: jt.changes.mapPos(qt.anchor, 1),
            head: jt.changes.mapPos(qt.head, 1)
          });
          bt = tt, dt = !0
        }
        for (const qt of jt.effects)
          if (qt.is(ut)) {
            if (!Number.isInteger(qt.value.anchor) || !Number.isInteger(qt.value.head)) {
              console.warn(`Code Editor: ignored player ${qt.value.playerId}'s cursor at ${qt.value.anchor}-${qt.value.head}`);
              continue
            }
            const Kt = jt.state.doc.length,
              Wt = {
                ...qt.value,
                anchor: Math.min(qt.value.anchor, Kt),
                head: Math.min(qt.value.head, Kt)
              };
            bt === tt.cursors && (bt = new Map(bt)), bt.set(Wt.playerId, Wt), dt = !0
          } else qt.is(gt) ? bt.has(qt.value) && (bt === tt.cursors && (bt = new Map(bt)), bt.delete(qt.value), dt = !0) : qt.is(Xt) && (dt = !0);
        return dt ? {
          cursors: bt,
          Yd: Ft(bt, Date.now())
        } : tt
      },
      provide: tt => Mt.h.Yd.from(tt, (tt => tt.Yd))
    });
    const Lt = St.B.define(),
      kt = Mt.d.mark({
        class: "CodeInsertFlash"
      }),
      ft = St.F.define({
        create: () => Mt.d.none,
        update(tt, jt) {
          let bt = tt.map(jt.changes);
          for (const dt of jt.effects) dt.is(Lt) && (bt = dt.value ? Mt.d.set(kt.range(dt.value.from, dt.value.to)) : Mt.d.none);
          return bt
        },
        provide: tt => Mt.h.Yd.from(tt)
      }),
      wt = St.F.define({
        create: () => !1,
        update: (tt, jt) => tt || void 0 !== jt.annotation(St.I.userEvent) && !jt.annotation(St.I.remote)
      }),
      At = [ft, wt];

    function tj(tt) {
      return tt.field(wt)
    }
    const jj = 3e4;

    function bj(tt, jt) {
      const bt = (0, Wt.useRef)(null);
      (0, Wt.useEffect)((() => {
        var tt;
        (null === (tt = bt.current) || void 0 === tt ? void 0 : tt.path) !== jt && (bt.current = null)
      }), [jt]);
      const dt = tt => {
        var dt;
        const qt = bt.current;
        if (null === tt || void 0 === tt || !tt.dom.isConnected || !qt || qt.path !== jt) return;
        bt.current = null;
        const {
          tJ: Wt
        } = qt;
        if (Wt && null !== Wt.text && performance.now() - Wt.at < jj) {
          const jt = function(tt, jt) {
            if (tt === jt) return null;
            const bt = Math.min(tt.length, jt.length);
            let dt = 0;
            for (; dt < bt && tt[dt] === jt[dt];) dt++;
            let qt = 0;
            for (; qt < bt - dt && tt[tt.length - 1 - qt] === jt[jt.length - 1 - qt];) qt++;
            return {
              from: dt,
              to: tt.length - qt,
              insert: jt.slice(dt, jt.length - qt)
            }
          }(tt.state.doc.toString(), Wt.text);
          null !== jt && tt.dispatch({
            changes: jt,
            userEvent: Wt.placed ? "input" : void 0
          })
        }
        const {
          doc: Dt
        } = tt.state, Qt = Dt.line(Math.min(Math.max(qt.line, 1), Dt.lines)), Ct = Qt.from + Math.min(null !== (dt = qt.column) && void 0 !== dt ? dt : 0, Qt.length);
        tt.dispatch({
          selection: {
            anchor: Ct
          },
          effects: Kt.c.scrollIntoView(Ct, {
            y: "center"
          }),
          userEvent: null !== Wt && void 0 !== Wt && Wt.placed ? "select" : void 0
        }), !1 !== (null === Wt || void 0 === Wt ? void 0 : Wt.focused) && tt.focus()
      };
      return (0, Yt.g)("CodeEditorGoToLine", (jt => {
        bt.current = jt, dt(tt.current)
      })), (0, Yt.g)("CodeEditorKeepEdits", (() => {
        const dt = tt.current;
        if (null === dt || !dt.dom.isConnected || null === jt) return;
        const {
          doc: qt,
          selection: Kt
        } = dt.state, {
          head: Wt
        } = Kt.main, Dt = qt.lineAt(Wt), Qt = {
          text: (0, Ot.l)(dt.state).length > 0 ? qt.toString() : null,
          at: performance.now(),
          focused: dt.hasFocus,
          placed: tj(dt.state)
        };
        bt.current = {
          path: jt,
          line: Dt.number,
          column: Wt - Dt.from,
          tJ: Qt
        }
      })), tt => {
        var qt;
        const Kt = bt.current;
        !1 === (null === Kt || void 0 === Kt || null === (qt = Kt.tJ) || void 0 === qt ? void 0 : qt.focused) && Kt.path === jt || tt.focus(), dt(tt)
      }
    }
    var dj = bt(5085),
      qj = bt(1204);

    function Kj(tt, jt) {
      const {
        t: bt
      } = (0, qj.J)();
      (0, Yt.g)("CodeEditorInsertText", (dt => {
        let {
          text: qt,
          focus: Kt
        } = dt;
        const Wt = tt.current,
          Dt = null !== Wt && void 0 !== Wt && Wt.dom.isConnected ? function(tt, jt) {
            if (!tj(tt)) return null;
            const {
              from: bt,
              to: dt
            } = tt.selection.main, qt = bt + jt.length;
            return {
              changes: {
                from: bt,
                to: dt,
                insert: jt
              },
              selection: {
                anchor: qt
              },
              effects: [Mt.h.scrollIntoView(qt, {
                y: "center"
              }), Lt.of({
                from: bt,
                to: qt
              })],
              userEvent: "input"
            }
          }(Wt.state, qt) : null;
        null !== Wt && null !== Dt ? (Wt.dispatch(Dt), Kt && Wt.focus(), setTimeout((() => {
          Wt.dom.isConnected && Wt.dispatch({
            effects: Lt.of(null)
          })
        }), 1500)) : (0, dj.d)(qt).then((() => {
          jt({
            message: bt("codeEditorWorld:pickCopied", {
              coords: qt
            }),
            type: "success"
          })
        }), (tt => {
          console.error("Pick could not copy the coordinates", tt), jt({
            message: bt("codeEditorWorld:pickPlaceCursor", {
              coords: qt
            }),
            type: "warning"
          })
        }))
      }))
    }
    var Wj = bt(53750);
    const Dj = "#e45649",
      aj = "#383a42",
      Qj = "#696c77",
      Cj = "#986801",
      Jj = "#e5e5e6",
      Vj = "#fafafa",
      pj = "#eaeaeb",
      Ij = "#526fff",
      Tj = Mt.h.theme({
        "&": {
          color: aj,
          backgroundColor: Vj
        },
        ".cm-content": {
          caretColor: Ij
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: Ij
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: "#d7d8de"
        },
        ".cm-panels": {
          backgroundColor: "#f0f0f1",
          color: aj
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
          backgroundColor: Vj,
          color: Qj,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: Jj
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#555"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: pj
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: pj,
          borderBottomColor: pj
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: Jj,
            color: aj
          }
        }
      }, {
        dark: !1
      }),
      nj = xt.c.define([{
        tag: Wj.g.keyword,
        color: "#a626a4"
      }, {
        tag: [Wj.g.name, Wj.g.deleted, Wj.g.character, Wj.g.propertyName, Wj.g.macroName],
        color: Dj
      }, {
        tag: [Wj.g.function(Wj.g.variableName), Wj.g.labelName],
        color: "#4078f2"
      }, {
        tag: [Wj.g.color, Wj.g.constant(Wj.g.name), Wj.g.standard(Wj.g.name)],
        color: Cj
      }, {
        tag: [Wj.g.definition(Wj.g.name), Wj.g.separator],
        color: aj
      }, {
        tag: [Wj.g.typeName, Wj.g.className, Wj.g.number, Wj.g.changed, Wj.g.annotation, Wj.g.modifier, Wj.g.self, Wj.g.namespace],
        color: "#c18401"
      }, {
        tag: [Wj.g.operator, Wj.g.operatorKeyword, Wj.g.url, Wj.g.escape, Wj.g.regexp, Wj.g.link, Wj.g.special(Wj.g.string)],
        color: "#0184bc"
      }, {
        tag: [Wj.g.meta, Wj.g.comment],
        color: Qj
      }, {
        tag: Wj.g.strong,
        fontWeight: "bold"
      }, {
        tag: Wj.g.emphasis,
        fontStyle: "italic"
      }, {
        tag: Wj.g.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: Wj.g.link,
        color: Qj,
        textDecoration: "underline"
      }, {
        tag: Wj.g.heading,
        fontWeight: "bold",
        color: Dj
      }, {
        tag: [Wj.g.atom, Wj.g.bool, Wj.g.special(Wj.g.variableName)],
        color: Cj
      }, {
        tag: [Wj.g.processingInstruction, Wj.g.string, Wj.g.inserted],
        color: "#50a14f"
      }, {
        tag: Wj.g.invalid,
        color: "#000000"
      }]),
      oj = [Tj, (0, xt.eb)(nj)];
    var rj = bt(38369),
      ij = bt(53850);
    const Rj = Kt.h.define(),
      zj = Kt.k.define({
        create: () => !1,
        update(tt, jt) {
          for (const bt of jt.effects) bt.is(Rj) && (tt = bt.value);
          return tt
        }
      }),
      lj = [{
        action: "explain",
        label: "Explain this"
      }, {
        action: "fix",
        label: "Fix this"
      }, {
        action: "change",
        label: "Change this\u2026"
      }];

    function Bj(tt, jt) {
      return [zj, Kt.n.fromClass(class {
        constructor(tt) {
          this.view = tt, this.onDown = tt => {
            const jt = tt.target instanceof Element && null !== tt.target.closest(".cm-tooltip");
            0 !== tt.button || jt || this.view.state.field(zj) || this.view.dispatch({
              effects: Rj.of(!0)
            })
          }, this.onUp = () => {
            this.view.state.field(zj) && this.view.dispatch({
              effects: Rj.of(!1)
            })
          }, tt.dom.addEventListener("mousedown", this.onDown), document.addEventListener("mouseup", this.onUp), window.addEventListener("blur", this.onUp)
        }
        destroy() {
          this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
        }
      }), Kt.v.compute(["selection", zj], (bt => function(tt, jt, bt) {
        const dt = tt.selection.main;
        return dt.empty || tt.field(zj) || tt.sliceDoc(dt.from, dt.to).trim().length < 2 ? null : {
          pos: dt.from,
          above: !0,
          create: tt => {
            const dt = document.createElement("div");
            dt.className = "CodeSelectionActions", dt.setAttribute("role", "toolbar"), dt.setAttribute("aria-label", "AI Helper: picked code");
            for (const {
                action: qt,
                label: Kt
              }
              of lj) {
              if (!bt && "explain" !== qt) continue;
              const Wt = document.createElement("button");
              Wt.type = "button", Wt.textContent = Kt, "change" !== qt && (Wt.title = ij.d, Wt.dataset.asksAi = "true"), Wt.addEventListener("mousedown", (tt => {
                tt.preventDefault()
              })), Wt.addEventListener("click", (() => {
                const bt = tt.state.selection.main;
                if (bt.empty) return;
                const dt = {
                  action: qt,
                  path: jt,
                  fromLine: tt.state.doc.lineAt(bt.from).number,
                  toLine: tt.state.doc.lineAt(bt.to > bt.from && tt.state.doc.lineAt(bt.to).from === bt.to ? bt.to - 1 : bt.to).number,
                  text: tt.state.sliceDoc(bt.from, bt.to)
                };
                st.k.kC("WorldCodeAiSelection", dt), tt.dispatch({
                  selection: {
                    anchor: bt.to
                  }
                })
              })), dt.appendChild(Wt)
            }
            return {
              dom: dt
            }
          }
        }
      }(bt, tt, jt)))]
    }
    var Yj = bt(1317);
    const Nj = new Set(["(", "{", "[", "<"]),
      vj = new Set([")", "}", "]", ">"]),
      Oj = {
        text: "var(--codeTooltipText, white)",
        parameterName: "var(--codeTooltipParameterName, orange)",
        parameter: "var(--codeTooltipParameter, cyan)",
        suffix: "var(--codeTooltipSuffix, pink)",
        docs: "var(--codeTooltipDocs, gray)"
      };

    function Sj(tt) {
      let jt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;

      function bt(tt, jt) {
        let bt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const dt = [];
        for (const qt of tt) {
          let tt;
          tt = "punctuation" === qt.kind ? Oj.text : "parameterName" === qt.kind ? Oj.parameterName : jt, dt.push({
            str: qt.text,
            style: {
              color: tt,
              opacity: bt ? .5 : void 0
            }
          })
        }
        return dt
      }
      const dt = [];
      if (dt.push(...bt(tt.prefixDisplayParts, Oj.text)), tt.parameters.length > 0) {
        dt.push("\n");
        for (let qt = 0; qt < tt.parameters.length; qt++) {
          const Kt = tt.parameters[qt];
          dt.push("\t"), dt.push(...bt(Kt.displayParts, Oj.parameter, null !== jt && qt !== jt)), dt.push("\n")
        }
      }
      return dt.push(...bt(tt.suffixDisplayParts, Oj.suffix)), tt.documentation && (dt.push("\n\n"), dt.push(...bt(tt.documentation, Oj.docs))), dt
    }
    var Mj = function(tt) {
      return tt[tt.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", tt[tt.DuplicateIdentifier = 2300] = "DuplicateIdentifier", tt
    }(Mj || {});
    const Hj = new Set([Mj.DuplicateIdentifier]),
      cj = new Set([Mj.VariableDefinedElsewhere]),
      sj = new Set([]),
      mj = "/index.js";

    function ej(tt) {
      return "/" + tt
    }

    function Uj(tt, jt, bt) {
      tt.getSourceFile(jt) && tt.deleteFile(jt), tt.createFile(jt, bt)
    }

    function Gj(tt) {
      return !!tt && ((0, lt.t)(tt) || (0, lt.q)(tt))
    }

    function xj(tt, jt, bt) {
      return () => {
        let dt = [...jt.languageService.getSemanticDiagnostics(bt), ...jt.languageService.getSyntacticDiagnostics(bt)];
        return dt = dt.filter((tt => !(0, Nt.C)(tt.start) && !(0, Nt.C)(tt.length) && !Hj.has(tt.code))), tt || (dt = dt.filter((tt => !cj.has(tt.code)))), dt.map((tt => ({
          from: tt.start,
          to: tt.start + tt.length,
          message: "string" === typeof tt.messageText ? tt.messageText : tt.messageText.messageText,
          severity: sj.has(tt.code) ? "warning" : "error"
        })))
      }
    }

    function hj(tt, jt) {
      return bt => {
        var dt, qt;
        const Kt = tt.languageService.getCompletionsAtPosition(jt, bt.pos, {});
        if (!Kt) return {
          from: bt.pos,
          options: []
        };
        let Wt = null !== (dt = null === (qt = Kt.optionalReplacementSpan) || void 0 === qt ? void 0 : qt.start) && void 0 !== dt ? dt : bt.pos;
        if (!Kt.optionalReplacementSpan) {
          const tt = bt.state.doc.sliceString(0, bt.pos);
          for (; Wt > 0 && /[\w$]/.test(tt[Wt - 1]);) Wt--
        }
        return Kt.entries = Kt.entries.filter((tt => tt.kind !== nt().ScriptElementKind.warning)), {
          from: Wt,
          options: Kt.entries.map((dt => {
            var qt, Kt, Dt, Qt;
            const Ct = tt.languageService.getCompletionEntryDetails(jt, bt.pos, dt.name, {}, dt.source, {}, dt.data),
              Jt = null !== (qt = null === (Kt = dt.replacementSpan) || void 0 === Kt ? void 0 : Kt.start) && void 0 !== qt ? qt : Wt,
              Vt = dt.replacementSpan ? dt.replacementSpan.start + dt.replacementSpan.length : bt.pos,
              pt = null !== (Dt = dt.insertText) && void 0 !== Dt ? Dt : dt.name;
            return {
              label: dt.name,
              detail: null === Ct || void 0 === Ct ? void 0 : Ct.displayParts.map((tt => tt.text)).join(""),
              info: null === Ct || void 0 === Ct || null === (Qt = Ct.documentation) || void 0 === Qt ? void 0 : Qt.map((tt => tt.text)).join(""),
              apply: tt => {
                tt.dispatch({
                  changes: {
                    from: Jt,
                    to: Vt,
                    insert: pt
                  },
                  selection: {
                    anchor: Jt + pt.length
                  }
                })
              }
            }
          }))
        }
      }
    }

    function Zj(tt) {
      return jt => {
        const bt = document.createElement("div");
        bt.className = "CodeEditorTooltip";
        let dt = !1;
        return queueMicrotask((() => {
          dt || (Dt.render((0, Yj.jsx)(pt.b, {
            text: tt
          }), bt), jt.requestMeasure())
        })), {
          dom: bt,
          destroy() {
            dt = !0, queueMicrotask((() => {
              Dt.unmountComponentAtNode(bt)
            }))
          }
        }
      }
    }

    function Pj(tt, jt, bt) {
      return dt => {
        var qt;
        if (!jt) return [];
        const Kt = null === (qt = dt.selection.Dn[0]) || void 0 === qt ? void 0 : qt.head;
        if (void 0 === Kt) return [];
        const Wt = tt.languageService.getSignatureHelpItems(bt, Kt, {});
        if (!Wt || !Wt.items.length) return [];
        const Dt = Wt.applicableSpan.start - Wt.items[0].prefixDisplayParts.map((tt => tt.text)).join("").length,
          Qt = Wt.applicableSpan.start,
          Ct = dt.doc.lineAt(Kt),
          Jt = Ct.from,
          Vt = Math.min(Ct.to, Kt);
        let pt, It;
        return Dt < Jt ? (pt = Jt, It = Vt) : (pt = Dt, It = Qt), [{
          pos: pt,
          end: It,
          above: !1,
          create: Zj(Sj(Wt.items[0], Wt.argumentIndex))
        }]
      }
    }

    function uj(tt, jt) {
      return (bt, dt, qt) => {
        const Kt = tt.languageService.getQuickInfoAtPosition(jt, dt);
        if (!Kt) return [];
        const Wt = Kt.textSpan.start,
          Dt = Kt.textSpan.start + Kt.textSpan.length;
        if (dt < Wt || dt >= Dt) return [];
        if (Kt.kind === nt().ScriptElementKind.memberFunctionElement || Kt.kind === nt().ScriptElementKind.variableElement && "declare" === Kt.kindModifiers) {
          const tt = Kt.displayParts.findIndex((tt => "space" === tt.kind)); - 1 !== tt && (Kt.displayParts = Kt.displayParts.slice(tt));
          const jt = {
              prefixDisplayParts: [],
              parameters: [],
              suffixDisplayParts: [],
              documentation: []
            },
            bt = Kt.displayParts.findIndex((tt => "punctuation" === tt.kind && "(" === tt.text)); - 1 !== bt && (jt.prefixDisplayParts = Kt.displayParts.slice(0, bt + 1), Kt.displayParts = Kt.displayParts.slice(bt + 1));
          const dt = Kt.displayParts.findLastIndex((tt => "punctuation" === tt.kind && ")" === tt.text)); - 1 !== dt && (jt.suffixDisplayParts = Kt.displayParts.slice(dt), Kt.displayParts = Kt.displayParts.slice(0, dt));
          let qt = 0,
            Qt = [];
          for (const Wt of Kt.displayParts)
            if (Nj.has(Wt.text) ? qt++ : vj.has(Wt.text) && qt--, "lineBreak" !== Wt.kind) {
              if ("space" === Wt.kind) {
                if (0 === Qt.length) continue;
                Qt.push({
                  kind: "space",
                  text: " "
                })
              } else Qt.push(Wt);
              0 === qt && "," === Wt.text && (jt.parameters.push({
                displayParts: Qt
              }), Qt = [])
            } return Qt.length > 0 && jt.parameters.push({
            displayParts: Qt
          }), jt.documentation = Kt.documentation, [{
            pos: Wt,
            end: Dt,
            above: !0,
            create: Zj(Sj(jt))
          }]
        }
        const Qt = [];
        for (const tt of Kt.displayParts) Qt.push({
          str: tt.text,
          style: {
            color: Oj.text
          }
        });
        if (Kt.documentation) {
          Qt.push("\n\n");
          for (const tt of Kt.documentation) Qt.push({
            str: tt.text,
            style: {
              color: Oj.docs
            }
          })
        }
        return [{
          pos: Wt,
          end: Dt,
          above: !0,
          create: Zj(Qt)
        }]
      }
    }
    const gj = {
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
      semicolons: nt().SemicolonPreference.Insert
    };
    const Xj = Kt.h.define(),
      Ej = {
        lineNumbers: !0,
        tabSize: 4
      };

    function Fj(tt) {
      let {
        isLobbyCode: jt,
        code: bt,
        onChange: Dt,
        canEditCode: pt,
        setTemporaryMessage: Tt,
        close: Nt,
        showTooltips: Et,
        lightMode: Ft,
        collabState: Lt,
        onRemoteDocChange: kt,
        files: ft,
        activePath: wt,
        pluginName: tj,
        pluginFile: jj,
        pluginSource: dj,
        setActiveDocReplacer: qj,
        showAiHints: Wj,
        canAiChangeCode: Dj = pt
      } = tt;
      const [aj, Qj] = (0, Wt.useState)(null), Cj = null === Lt || void 0 === Lt ? void 0 : Lt.version, Jj = null === Lt || void 0 === Lt ? void 0 : Lt.clientID, Vj = (0, Wt.useRef)({
        isLobbyCode: jt,
        files: ft,
        code: bt,
        activePath: wt
      }), pj = (0, Wt.useRef)(kt);
      pj.current = kt;
      const Ij = (0, Wt.useRef)(null),
        Tj = (0, Wt.useRef)(Lt);
      Tj.current = Lt;
      const nj = (0, Wt.useRef)(null),
        ij = (0, Wt.useRef)(null),
        Rj = (0, Wt.useRef)(null),
        zj = (0, Wt.useRef)(Nt);
      zj.current = Nt;
      const lj = (0, Wt.useRef)(bt);
      lj.current = bt;
      const Nj = (0, Wt.useRef)(dj);
      Nj.current = dj;
      const vj = function(tt, jt, bt, dt) {
        return bt ? `/plugin-preview/${bt}/${null!==dt&&void 0!==dt?dt:"index.ts"}` : tt ? ej(null !== jt && void 0 !== jt ? jt : zt.f) : mj
      }(jt, wt, tj, jj);
      (0, Wt.useEffect)((() => {
        !async function() {
          const {
            isLobbyCode: tt,
            files: jt,
            code: bt,
            activePath: dt
          } = Vj.current, qt = {
            allowJs: !0,
            checkJs: !1,
            noLib: !0,
            strict: !1,
            module: nt().ModuleKind.ESNext,
            moduleResolution: nt().ModuleResolutionKind.Bundler,
            target: nt().ScriptTarget.ES2015,
            paths: {
              "@bloxd": ["/node_modules/@bloxd/index.d.ts"],
              ...Object.fromEntries(Object.values(Rt.c).map((tt => [tt.specifier, [tt.typesVfsPath]])))
            }
          }, Kt = new Map, Wt = [];
          if (tt) {
            const tt = null !== jt && void 0 !== jt ? jt : {
              [zt.f]: bt || "\n"
            };
            for (const [jt, bt] of Object.entries(tt)) {
              const tt = ej(jt);
              Kt.set(tt, bt || "\n"), Wt.push(tt)
            }
            const qt = ej(null !== dt && void 0 !== dt ? dt : zt.f);
            Kt.has(qt) ? Kt.set(qt, bt || "\n") : (Kt.set(qt, bt || "\n"), Wt.push(qt)), Kt.set("/node_modules/@bloxd/index.d.ts", Jt.default), Wt.push("/node_modules/@bloxd/index.d.ts");
            for (const jt of Object.values(Rt.c)) {
              Kt.set(jt.typesVfsPath, jt.types), Wt.push(jt.typesVfsPath);
              for (const [tt, bt] of Object.entries(jt.files)) {
                const dt = `/plugin-preview/${jt.name}/${tt}`;
                Kt.set(dt, bt || "\n"), Wt.push(dt)
              }
            }
          } else Kt.set(mj, bt || "\n"), Wt.push(mj);
          Kt.set("/globals.d.ts", tt ? Ct.c : Qt.e), Kt.set("/lib.d.ts", Vt.c), Wt.push("/globals.d.ts", "/lib.d.ts");
          const Dt = It.b(Kt),
            pt = It.e(Dt, Wt, nt(), qt);
          Qj({
            nJ: pt,
            fsMap: Kt
          })
        }()
      }), []), (0, Wt.useEffect)((() => {
        var tt, dt;
        if (!aj || !jt) return;
        const {
          nJ: qt,
          fsMap: Kt
        } = aj;
        if (function(tt, jt, bt) {
            const dt = new Set;
            for (const [qt, Kt] of Object.entries(bt)) {
              const bt = ej(qt);
              dt.add(bt);
              const Wt = Kt || "\n";
              jt.get(bt) !== Wt && (jt.set(bt, Wt), Uj(tt, bt, Wt))
            }
            for (const qt of [...jt.keys()]) "/globals.d.ts" === qt || "/lib.d.ts" === qt || qt.startsWith("/node_modules/") || qt.startsWith("/plugin-preview/") || dt.has(qt) || (jt.delete(qt), tt.getSourceFile(qt) && tt.deleteFile(qt))
          }(qt, Kt, null !== ft && void 0 !== ft ? ft : {
            [zt.f]: bt || "\n"
          }), tj) return void Uj(qt, vj, dj || "\n");
        const Wt = null !== (tt = null === (dt = Ij.current) || void 0 === dt ? void 0 : dt.state.doc.toString()) && void 0 !== tt ? tt : bt;
        Uj(qt, vj, Wt || "\n")
      }), [ft, wt, aj, tj, dj, vj, bt, jt]), (0, Wt.useEffect)((() => {
        if (!aj) return;
        const {
          nJ: tt
        } = aj;
        Uj(tt, vj, (tj ? dj : bt) || "\n")
      }), [bt, tj, dj, vj, aj]), (0, Wt.useEffect)((() => () => {
        ij.current && (ij.current(), ij.current = null)
      }), []), (0, Wt.useEffect)((() => (qj(((tt, jt) => {
        if (tj) return !1;
        const bt = Ij.current,
          dt = Tj.current,
          qt = dt ? (0, lt.A)(dt.docKey) : null;
        if (!bt || !dt || nj.current !== dt.clientID || tt !== qt) return !1;
        const Kt = bt.state.doc.toString();
        return Kt !== jt && bt.dispatch({
          changes: {
            from: 0,
            to: Kt.length,
            insert: jt
          }
        }), !0
      })), () => {
        Ij.current = null, nj.current = null, qj(null)
      })), [qj, tj]);
      const Oj = jt ? tj ? null : null !== wt && void 0 !== wt ? wt : zt.f : rj.e,
        Sj = bj(Ij, Oj);
      Kj(Ij, Tt), (0, Yt.g)("FormatCode", (() => {
        if (!aj || !Ij.current || tj) return;
        const {
          nJ: tt,
          fsMap: bt
        } = aj, dt = tt.getSourceFile(vj).getFullText();
        let qt = 0;
        if (jt && ft)
          for (const [jt, Dt] of Object.entries(ft)) jt !== (null !== wt && void 0 !== wt ? wt : zt.f) && (qt += Dt.length);
        const Kt = function(tt, jt, bt, dt, qt) {
          const Kt = tt.languageService.getFormattingEditsForDocument(dt, gj);
          if (!Kt.length) return vt.b.error("Code is already formatted.");
          Kt.sort(((tt, jt) => jt.span.start - tt.span.start));
          let Wt = tt.getSourceFile(dt).getFullText();
          for (const Dt of Kt) Wt = Wt.slice(0, Dt.span.start) + Dt.da + Wt.slice(Dt.span.start + Dt.span.length);
          return Wt !== (bt ? (0, Bt.p)(Wt, qt) : (0, Bt.m)(Wt)) ? vt.b.error("Formatting the code will go beyond the character limit.") : vt.b.value(Wt)
        }(tt, 0, jt, vj, qt);
        if (Kt.isError()) return void Tt({
          message: Kt.asError().message,
          type: "warning"
        });
        const Wt = Kt.getValue();
        Wt && (Ij.current.dispatch({
          changes: {
            from: 0,
            to: dt.length,
            insert: Wt
          },
          selection: {
            anchor: Wt.length
          }
        }), Uj(tt, vj, Wt), Dt(Wt))
      }));
      const Mj = (0, Wt.useMemo)((() => {
        if (!aj) return [];
        const {
          nJ: tt,
          fsMap: bt
        } = aj;
        ! function(tt, jt, bt, dt) {
          if (tt.getSourceFile(bt)) return;
          const qt = dt || "\n";
          jt.set(bt, qt), tt.createFile(bt, qt)
        }(tt, bt, vj, (tj ? Nj.current : lj.current) || "\n");
        const Wt = jt && Gj(tj ? null !== jj && void 0 !== jj ? jj : "index.ts" : wt),
          Dt = [(0, qt.c)({
            jsx: !1,
            typescript: Wt
          }), Kt.d.highest(Kt.c.domEventHandlers({
            keydown: tt => "Escape" === tt.key ? (zj.current(), tt.stopPropagation(), !0) : (tt.stopPropagation(), !1)
          })), (0, dt.b)({
            override: [hj(tt, vj)]
          }), Mt.m.fromClass(class {
            constructor(tt) {
              this.view = tt, this.timeout = null, this.scheduleParse()
            }
            update(tt) {
              (tt.docChanged || tt.viewportChanged) && this.scheduleParse()
            }
            destroy() {
              null !== this.timeout && (clearTimeout(this.timeout), this.timeout = null)
            }
            scheduleParse() {
              null === this.timeout && (this.timeout = setTimeout((() => {
                this.timeout = null;
                const tt = this.view.viewport.to;
                (0, xt.gb)(this.view.state, tt) || (0, xt.I)(this.view, tt, ht) || this.scheduleParse()
              }), Zt))
            }
          }), ...At, Kt.c.lineWrapping, Kt.k.define({
            create: Pj(tt, Et, vj),
            update(jt, bt) {
              const dt = bt.effects.some((tt => tt.is(Xj)));
              return bt.docChanged || bt.selection || dt ? (Uj(tt, vj, bt.state.doc.toString() || " "), Pj(tt, Et, vj)(bt.state)) : jt
            },
            provide: tt => Kt.v.computeN([tt], (jt => jt.field(tt)))
          }), (0, Kt.s)(uj(tt, vj)), (0, rt.h)(xj(jt, tt, vj)), Kt.n.fromClass(class {
            constructor(tt) {
              this.view = tt, this.searchPanel = null
            }
            update(tt) {
              const jt = tt.view.dom.querySelector(".cm-search");
              if (jt !== this.searchPanel) {
                if (this.searchPanel = jt, !this.searchPanel) return;
                this.searchPanel.addEventListener("keydown", (tt => {
                  "Escape" === tt.key && (0, ot.e)(this.view), tt.stopPropagation()
                }))
              }
            }
          })];
        Wj && !tj && Dt.push(Bj(jt ? null !== wt && void 0 !== wt ? wt : zt.f : rj.e, Dj));
        const Qt = Tj.current;
        if (Qt && !tj) {
          Dt.push(... function(tt, jt, bt, dt, qt) {
            let Kt = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const Wt = (0, lt.A)(bt),
              Dt = Mt.m.fromClass(class {
                constructor(tt) {
                  this.view = tt, this.pushing = !1, this.pushTimeout = null, this.pushDelayTimeout = null, this.cursorTimeout = null, this.lastPushTime = 0, this.pulling = !1, this.pullPending = !1, this.lastCursorSent = 0, this.destroyed = !1, this.subToken = void 0, this.subToken = st.k.subscribe("codeCollab", (tt => {
                    tt.docKey === Wt && tt.type === lt.h.Updates && (tt.updates ? this.applyUpdates(tt.updates) : this.pull())
                  })), this.pull()
                }
                applyUpdates(tt) {
                  const jt = JSON.parse(tt).map((tt => ({
                    clientID: tt.clientID,
                    changes: St.ChangeSet.fromJSON(tt.changes)
                  })));
                  jt.length > 0 && (this.view.dispatch((0, Ot.j)(this.view.state, jt)), qt && qt(this.view.state.doc.toString())), this.clearPushState(), this.push()
                }
                clearPushState() {
                  this.pushing = !1, this.pushTimeout && (clearTimeout(this.pushTimeout), this.pushTimeout = null), this.pushDelayTimeout && (clearTimeout(this.pushDelayTimeout), this.pushDelayTimeout = null)
                }
                update(tt) {
                  Kt && (tt.docChanged && this.push(), this.sendCursor())
                }
                push() {
                  const tt = (0, Ot.l)(this.view.state);
                  if (this.pushing || !tt.length) return;
                  const jt = Date.now() - this.lastPushTime;
                  if (jt < Gt) return void(this.pushDelayTimeout || (this.pushDelayTimeout = setTimeout((() => {
                    this.pushDelayTimeout = null, this.push()
                  }), Gt - jt)));
                  this.pushing = !0, this.lastPushTime = Date.now(), this.pushTimeout = setTimeout((() => {
                    this.clearPushState(), this.push()
                  }), et);
                  const bt = (0, Ot.g)(this.view.state),
                    qt = tt.map((tt => ({
                      clientID: tt.clientID,
                      changes: tt.changes.toJSON()
                    }))),
                    Kt = JSON.stringify(qt);
                  Kt.length <= lt.l ? Ht.gameBridge.send("sendCodeCollab", {
                    sb: lt.d.Push,
                    mb: Wt,
                    eb: bt,
                    xb: Kt
                  }) : (0, mt.postJsonWithMetricsCookiesAndJsonResponse)(`${dt.gsUrl}/code/collab-push`, ct.p["collab-push"].toBuffer({
                    gameNameWithVariation: dt.gameNameWithVariation,
                    lobbyName: dt.lobbyName,
                    docKey: Wt,
                    version: bt,
                    updates: Kt
                  }), {
                    retries: 0
                  }).catch((tt => {
                    console.error("[CodeCollab] HTTP push failed", tt)
                  }))
                }
                pull() {
                  if (this.destroyed) return;
                  if (this.pulling) return void(this.pullPending = !0);
                  this.pulling = !0, this.pullPending = !1;
                  const tt = (0, Ot.g)(this.view.state);
                  (0, mt.postJsonWithMetricsCookiesAndJsonResponse)(`${dt.gsUrl}/code/collab-pull`, ct.p["collab-pull"].toBuffer({
                    gameNameWithVariation: dt.gameNameWithVariation,
                    lobbyName: dt.lobbyName,
                    docKey: Wt,
                    fromVersion: tt
                  }), {
                    retries: 1
                  }).then((tt => {
                    this.destroyed || (tt.fullDoc ? st.k.kC("codeCollabRejoin", {
                      docKey: Wt,
                      doc: tt.fullDoc,
                      version: tt.version
                    }) : this.applyUpdates(tt.updates))
                  })).catch((tt => {
                    console.error("[CodeCollab] Pull failed", tt)
                  })).finally((() => {
                    this.pulling = !1, this.pullPending && this.pull()
                  }))
                }
                sendCursor() {
                  const tt = Date.now();
                  if (tt - this.lastCursorSent < Ut) return void(this.cursorTimeout || (this.cursorTimeout = setTimeout((() => {
                    this.cursorTimeout = null, this.sendCursor()
                  }), Ut)));
                  this.lastCursorSent = tt;
                  const jt = this.view.state.selection.main;
                  Ht.gameBridge.send("sendCodeCollab", {
                    sb: lt.d.Cursor,
                    mb: Wt,
                    ub: jt.anchor,
                    gb: jt.head
                  })
                }
                destroy() {
                  this.destroyed = !0, st.k.unsubscribe(this.subToken), this.clearPushState(), this.cursorTimeout && clearTimeout(this.cursorTimeout)
                }
              });
            return [(0, Ot.d)({
              startVersion: tt,
              clientID: jt
            }), Dt]
          }(Cj, Jj, Qt.docKey, Qt.httpConfig, (tt => {
            var jt;
            null === (jt = pj.current) || void 0 === jt || jt.call(pj, tt)
          }), pt));
          const tt = function(tt, jt) {
            const bt = (0, lt.A)(tt);
            return {
              extensions: [yt],
              connect(tt) {
                if (jt) {
                  const bt = jt.map((tt => ut.of({
                    playerId: tt.playerId,
                    playerName: tt.playerName,
                    colour: tt.colour,
                    anchor: tt.anchor,
                    head: tt.head,
                    lastMoved: Date.now()
                  })));
                  bt.length > 0 && tt.dispatch({
                    effects: bt
                  })
                }
                const dt = st.k.subscribe("codeCollab", (jt => {
                    if (jt.docKey === bt)
                      if (jt.type === lt.h.RemoteCursor) tt.dispatch({
                        effects: ut.of({
                          playerId: jt.playerId,
                          playerName: jt.playerName,
                          colour: jt.colour,
                          anchor: jt.anchor,
                          head: jt.head,
                          lastMoved: Date.now()
                        })
                      });
                      else if (jt.type === lt.h.Presence) {
                      const bt = JSON.parse(jt.peers),
                        dt = new Set(bt.map((tt => tt.playerId))),
                        qt = tt.state.field(yt),
                        Kt = [];
                      for (const [tt] of qt.cursors) dt.has(tt) || Kt.push(gt.of(tt));
                      Kt.length > 0 && tt.dispatch({
                        effects: Kt
                      })
                    }
                  })),
                  qt = setInterval((() => {
                    tt.dom.isConnected ? tt.dispatch({
                      effects: Xt.of(Date.now())
                    }) : clearInterval(qt)
                  }), Pt);
                return () => {
                  st.k.unsubscribe(dt), clearInterval(qt)
                }
              }
            }
          }(Qt.docKey, Qt.existingCursors);
          Dt.push(...tt.extensions), Rj.current = tt.connect
        } else Rj.current = null;
        return Dt
      }), [jt, aj, Et, Cj, Jj, vj, wt, tj, jj, pt, Wj, Dj]);
      if (!aj || !Lt && !tj) return (0, Yj.jsx)("div", {
        className: "CodeEditorContent",
        children: (0, Yj.jsx)(it.b, {})
      });
      const Hj = tj ? `plugin-${tj}-${null!==jj&&void 0!==jj?jj:"index.ts"}` : Lt ? `collab-${Lt.clientID}` : `local-${jt}`;
      return (0, Yj.jsx)(Kt.o, {
        value: tj ? null !== dj && void 0 !== dj ? dj : "" : bt,
        onChange: Dt,
        extensions: Mj,
        className: "CodeEditorContent",
        theme: Ft ? oj : "dark",
        editable: pt && !tj,
        basicSetup: Ej,
        onCreateEditor: tt => {
          var jt;
          Ij.current = tt, nj.current = null !== (jt = null === Lt || void 0 === Lt ? void 0 : Lt.clientID) && void 0 !== jt ? jt : null, Sj(tt), ij.current && ij.current(), Rj.current && (ij.current = Rj.current(tt))
        }
      }, Hj)
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);