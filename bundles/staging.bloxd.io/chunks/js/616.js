export const id = 616;
export const ids = [616];
export const modules = {
  54138: (ss, Qs, fs) => {
    fs.r(Qs), fs.d(Qs, {
      default: () => WQ
    });
    var Ts = fs(54143),
      ws = fs(54189),
      Ds = fs(54196),
      Ks = fs(53),
      ls = fs(73),
      Fs = fs(54211),
      vs = fs(54213),
      Us = fs(5888),
      Hs = fs(54219),
      as = fs(2118),
      Bs = fs(54227),
      Os = fs(54239),
      As = fs.n(Os),
      Ms = fs(54198),
      ys = fs(54202),
      es = fs(1491),
      ns = fs(38821),
      Ns = fs(1319),
      cs = fs(3515),
      Gs = fs(38073),
      Cs = fs(1600),
      ks = fs(641),
      hs = fs(1324),
      Zs = fs(54295),
      Ls = fs(54147),
      ds = fs(54156),
      ts = fs(2147),
      rs = fs(2536),
      us = fs(28),
      Is = fs(1192);
    const ps = 1e4,
      xs = 250,
      qs = 250;
    var ms = fs(54172);
    const is = 50,
      Vs = 100;
    const Es = 2e3,
      zs = Ls.F.define(),
      Ys = Ls.F.define(),
      gs = Ls.F.define();
    class bs extends ds.u {
      constructor(ss, Qs, fs) {
        super(), this.colour = ss, this.playerName = Qs, this.showName = fs
      }
      toDOM() {
        const ss = document.createElement("span");
        ss.className = "cm-remote-cursor-wrapper", ss.style.borderLeftColor = this.colour;
        const Qs = document.createElement("span");
        if (Qs.className = "cm-remote-cursor", Qs.style.borderLeftColor = this.colour, ss.appendChild(Qs), this.showName) {
          const Qs = document.createElement("span");
          Qs.className = "cm-remote-cursor-name", Qs.style.backgroundColor = this.colour, Qs.textContent = this.playerName, ss.appendChild(Qs)
        }
        return ss
      }
      eq(ss) {
        return this.colour === ss.colour && this.playerName === ss.playerName && this.showName === ss.showName
      }
      get estimatedHeight() {
        return -1
      }
      ignoreEvent() {
        return !0
      }
    }

    function Ws(ss, Qs) {
      const fs = [],
        Ts = [];
      for (const [, Ks] of ss) {
        const ss = Qs - Ks.lastMoved < Es;
        if (fs.push({
            pos: Ks.head,
            decoration: ds.d.widget({
              widget: new bs(Ks.colour, Ks.playerName, ss),
              side: 1
            })
          }), Ks.anchor !== Ks.head) {
          const ss = Math.min(Ks.anchor, Ks.head),
            Qs = Math.max(Ks.anchor, Ks.head);
          Ts.push({
            from: ss,
            to: Qs,
            decoration: ds.d.mark({
              class: "cm-remote-selection",
              attributes: {
                style: `background-color: ${Ks.colour}33`
              }
            })
          })
        }
      }
      const ws = new Ls.y,
        Ds = [];
      for (const Ks of fs) Ds.push({
        bias: 1,
        deco: Ks.decoration,
        from: Ks.pos,
        to: Ks.pos
      });
      for (const Ks of Ts) Ds.push({
        bias: 0,
        deco: Ks.decoration,
        from: Ks.from,
        to: Ks.to
      });
      Ds.sort(((ss, Qs) => ss.from - Qs.from || ss.deco.startSide - Qs.deco.startSide || ss.bias - Qs.bias));
      for (const Ks of Ds) ws.add(Ks.from, Ks.to, Ks.deco);
      return ws.finish()
    }
    const Xs = Ls.G.define({
      create: () => ({
        cursors: new Map,
        Uf: ds.d.none
      }),
      update(ss, Qs) {
        let fs = ss.cursors,
          Ts = !1;
        if (Qs.docChanged) {
          const ss = new Map;
          for (const [Ts, ws] of fs) ss.set(Ts, {
            ...ws,
            anchor: Qs.changes.mapPos(ws.anchor, 1),
            head: Qs.changes.mapPos(ws.head, 1)
          });
          fs = ss, Ts = !0
        }
        for (const ws of Qs.effects)
          if (ws.is(zs)) {
            if (!Number.isInteger(ws.value.anchor) || !Number.isInteger(ws.value.head)) {
              console.warn(`Code Editor: ignored player ${ws.value.playerId}'s cursor at ${ws.value.anchor}-${ws.value.head}`);
              continue
            }
            const Ds = Qs.state.doc.length,
              Ks = {
                ...ws.value,
                anchor: Math.min(ws.value.anchor, Ds),
                head: Math.min(ws.value.head, Ds)
              };
            fs === ss.cursors && (fs = new Map(fs)), fs.set(Ks.playerId, Ks), Ts = !0
          } else ws.is(Ys) ? fs.has(ws.value) && (fs === ss.cursors && (fs = new Map(fs)), fs.delete(ws.value), Ts = !0) : ws.is(gs) && (Ts = !0);
        return Ts ? {
          cursors: fs,
          Uf: Ws(fs, Date.now())
        } : ss
      },
      provide: ss => ds.k.Uf.from(ss, (ss => ss.Uf))
    });
    const Rs = Ls.F.define(),
      Ps = ds.d.mark({
        class: "CodeInsertFlash"
      }),
      os = Ls.G.define({
        create: () => ds.d.none,
        update(ss, Qs) {
          let fs = ss.map(Qs.changes);
          for (const Ts of Qs.effects) Ts.is(Rs) && (fs = Ts.value ? ds.d.set(Ps.range(Ts.value.from, Ts.value.to)) : ds.d.none);
          return fs
        },
        provide: ss => ds.k.Uf.from(ss)
      }),
      Ss = Ls.G.define({
        create: () => !1,
        update: (ss, Qs) => ss || void 0 !== Qs.annotation(Ls.L.userEvent) && !Qs.annotation(Ls.L.remote)
      }),
      sQ = [os, Ss];

    function QQ(ss) {
      return ss.field(Ss)
    }
    const fQ = 3e4;

    function TQ(ss, Qs) {
      const fs = (0, Ks.useRef)(null);
      (0, Ks.useEffect)((() => {
        var ss;
        (null === (ss = fs.current) || void 0 === ss ? void 0 : ss.path) !== Qs && (fs.current = null)
      }), [Qs]);
      const Ts = ss => {
        var Ts;
        const ws = fs.current;
        if (null === ss || void 0 === ss || !ss.dom.isConnected || !ws || ws.path !== Qs) return;
        fs.current = null;
        const {
          QH: Ks
        } = ws;
        if (Ks && null !== Ks.text && performance.now() - Ks.at < fQ) {
          const Qs = function(ss, Qs) {
            if (ss === Qs) return null;
            const fs = Math.min(ss.length, Qs.length);
            let Ts = 0;
            for (; Ts < fs && ss[Ts] === Qs[Ts];) Ts++;
            let ws = 0;
            for (; ws < fs - Ts && ss[ss.length - 1 - ws] === Qs[Qs.length - 1 - ws];) ws++;
            return {
              from: Ts,
              to: ss.length - ws,
              insert: Qs.slice(Ts, Qs.length - ws)
            }
          }(ss.state.doc.toString(), Ks.text);
          null !== Qs && ss.dispatch({
            changes: Qs,
            userEvent: Ks.placed ? "input" : void 0
          })
        }
        const {
          doc: ls
        } = ss.state, Fs = ls.line(Math.min(Math.max(ws.line, 1), ls.lines)), vs = Fs.from + Math.min(null !== (Ts = ws.column) && void 0 !== Ts ? Ts : 0, Fs.length);
        ss.dispatch({
          selection: {
            anchor: vs
          },
          effects: Ds.b.scrollIntoView(vs, {
            y: "center"
          }),
          userEvent: null !== Ks && void 0 !== Ks && Ks.placed ? "select" : void 0
        }), !1 !== (null === Ks || void 0 === Ks ? void 0 : Ks.focused) && ss.focus()
      };
      return (0, Cs.f)("CodeEditorGoToLine", (Qs => {
        fs.current = Qs, Ts(ss.current)
      })), (0, Cs.f)("CodeEditorKeepEdits", (() => {
        const Ts = ss.current;
        if (null === Ts || !Ts.dom.isConnected || null === Qs) return;
        const {
          doc: ws,
          selection: Ds
        } = Ts.state, {
          head: Ks
        } = Ds.main, ls = ws.lineAt(Ks), Fs = {
          text: (0, Zs.h)(Ts.state).length > 0 ? ws.toString() : null,
          at: performance.now(),
          focused: Ts.hasFocus,
          placed: QQ(Ts.state)
        };
        fs.current = {
          path: Qs,
          line: ls.number,
          column: Ks - ls.from,
          QH: Fs
        }
      })), ss => {
        var ws;
        const Ds = fs.current;
        !1 === (null === Ds || void 0 === Ds || null === (ws = Ds.QH) || void 0 === ws ? void 0 : ws.focused) && Ds.path === Qs || ss.focus(), Ts(ss)
      }
    }
    var wQ = fs(5364),
      DQ = fs(1260);

    function KQ(ss, Qs) {
      const {
        t: fs
      } = (0, DQ.D)();
      (0, Cs.f)("CodeEditorInsertText", (Ts => {
        let {
          text: ws,
          focus: Ds
        } = Ts;
        const Ks = ss.current,
          ls = null !== Ks && void 0 !== Ks && Ks.dom.isConnected ? function(ss, Qs) {
            if (!QQ(ss)) return null;
            const {
              from: fs,
              to: Ts
            } = ss.selection.main, ws = fs + Qs.length;
            return {
              changes: {
                from: fs,
                to: Ts,
                insert: Qs
              },
              selection: {
                anchor: ws
              },
              effects: [ds.k.scrollIntoView(ws, {
                y: "center"
              }), Rs.of({
                from: fs,
                to: ws
              })],
              userEvent: "input"
            }
          }(Ks.state, ws) : null;
        null !== Ks && null !== ls ? (Ks.dispatch(ls), Ds && Ks.focus(), setTimeout((() => {
          Ks.dom.isConnected && Ks.dispatch({
            effects: Rs.of(null)
          })
        }), 1500)) : (0, wQ.d)(ws).then((() => {
          Qs({
            message: fs("codeEditorWorld:pickCopied", {
              coords: ws
            }),
            type: "success"
          })
        }), (ss => {
          console.error("Pick could not copy the coordinates", ss), Qs({
            message: fs("codeEditorWorld:pickPlaceCursor", {
              coords: ws
            }),
            type: "warning"
          })
        }))
      }))
    }
    var lQ = fs(54184);
    const FQ = "#e45649",
      vQ = "#383a42",
      UQ = "#696c77",
      HQ = "#986801",
      aQ = "#e5e5e6",
      BQ = "#fafafa",
      OQ = "#eaeaeb",
      AQ = "#526fff",
      MQ = ds.k.theme({
        "&": {
          color: vQ,
          backgroundColor: BQ
        },
        ".cm-content": {
          caretColor: AQ
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: AQ
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: "#d7d8de"
        },
        ".cm-panels": {
          backgroundColor: "#f0f0f1",
          color: vQ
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
          backgroundColor: BQ,
          color: UQ,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: aQ
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#555"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: OQ
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: OQ,
          borderBottomColor: OQ
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: aQ,
            color: vQ
          }
        }
      }, {
        dark: !1
      }),
      yQ = ms.c.define([{
        tag: lQ.k.keyword,
        color: "#a626a4"
      }, {
        tag: [lQ.k.name, lQ.k.deleted, lQ.k.character, lQ.k.propertyName, lQ.k.macroName],
        color: FQ
      }, {
        tag: [lQ.k.function(lQ.k.variableName), lQ.k.labelName],
        color: "#4078f2"
      }, {
        tag: [lQ.k.color, lQ.k.constant(lQ.k.name), lQ.k.standard(lQ.k.name)],
        color: HQ
      }, {
        tag: [lQ.k.definition(lQ.k.name), lQ.k.separator],
        color: vQ
      }, {
        tag: [lQ.k.typeName, lQ.k.className, lQ.k.number, lQ.k.changed, lQ.k.annotation, lQ.k.modifier, lQ.k.self, lQ.k.namespace],
        color: "#c18401"
      }, {
        tag: [lQ.k.operator, lQ.k.operatorKeyword, lQ.k.url, lQ.k.escape, lQ.k.regexp, lQ.k.link, lQ.k.special(lQ.k.string)],
        color: "#0184bc"
      }, {
        tag: [lQ.k.meta, lQ.k.comment],
        color: UQ
      }, {
        tag: lQ.k.strong,
        fontWeight: "bold"
      }, {
        tag: lQ.k.emphasis,
        fontStyle: "italic"
      }, {
        tag: lQ.k.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: lQ.k.link,
        color: UQ,
        textDecoration: "underline"
      }, {
        tag: lQ.k.heading,
        fontWeight: "bold",
        color: FQ
      }, {
        tag: [lQ.k.atom, lQ.k.bool, lQ.k.special(lQ.k.variableName)],
        color: HQ
      }, {
        tag: [lQ.k.processingInstruction, lQ.k.string, lQ.k.inserted],
        color: "#50a14f"
      }, {
        tag: lQ.k.invalid,
        color: "#000000"
      }]),
      eQ = [MQ, (0, ms.cb)(yQ)];
    var nQ = fs(38883),
      NQ = fs(54303);
    const cQ = Ds.i.define(),
      GQ = Ds.l.define({
        create: () => !1,
        update(ss, Qs) {
          for (const fs of Qs.effects) fs.is(cQ) && (ss = fs.value);
          return ss
        }
      }),
      jQ = [{
        action: "explain",
        label: "Explain this"
      }, {
        action: "fix",
        label: "Fix this"
      }, {
        action: "change",
        label: "Change this\u2026"
      }];

    function CQ(ss, Qs) {
      return [GQ, Ds.p.fromClass(class {
        constructor(ss) {
          this.view = ss, this.onDown = ss => {
            const Qs = ss.target instanceof Element && null !== ss.target.closest(".cm-tooltip");
            0 !== ss.button || Qs || this.view.state.field(GQ) || this.view.dispatch({
              effects: cQ.of(!0)
            })
          }, this.onUp = () => {
            this.view.state.field(GQ) && this.view.dispatch({
              effects: cQ.of(!1)
            })
          }, ss.dom.addEventListener("mousedown", this.onDown), document.addEventListener("mouseup", this.onUp), window.addEventListener("blur", this.onUp)
        }
        destroy() {
          this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
        }
      }), Ds.v.compute(["selection", GQ], (fs => function(ss, Qs, fs) {
        const Ts = ss.selection.main;
        return Ts.empty || ss.field(GQ) || ss.sliceDoc(Ts.from, Ts.to).trim().length < 2 ? null : {
          pos: Ts.from,
          above: !0,
          create: ss => {
            const Ts = document.createElement("div");
            Ts.className = "CodeSelectionActions", Ts.setAttribute("role", "toolbar"), Ts.setAttribute("aria-label", "AI Helper: picked code");
            for (const {
                action: ws,
                label: Ds
              }
              of jQ) {
              if (!fs && "explain" !== ws) continue;
              const Ks = document.createElement("button");
              Ks.type = "button", Ks.textContent = Ds, "change" !== ws && (Ks.title = NQ.c, Ks.dataset.asksAi = "true"), Ks.addEventListener("mousedown", (ss => {
                ss.preventDefault()
              })), Ks.addEventListener("click", (() => {
                const fs = ss.state.selection.main;
                if (fs.empty) return;
                const Ts = {
                  action: ws,
                  path: Qs,
                  fromLine: ss.state.doc.lineAt(fs.from).number,
                  toLine: ss.state.doc.lineAt(fs.to > fs.from && ss.state.doc.lineAt(fs.to).from === fs.to ? fs.to - 1 : fs.to).number,
                  text: ss.state.sliceDoc(fs.from, fs.to)
                };
                us.k.oU("WorldCodeAiSelection", Ts), ss.dispatch({
                  selection: {
                    anchor: fs.to
                  }
                })
              })), Ts.appendChild(Ks)
            }
            return {
              dom: Ts
            }
          }
        }
      }(fs, ss, Qs)))]
    }
    var kQ = fs(1357);
    const hQ = new Set(["(", "{", "[", "<"]),
      ZQ = new Set([")", "}", "]", ">"]),
      LQ = {
        text: "var(--codeTooltipText, white)",
        parameterName: "var(--codeTooltipParameterName, orange)",
        parameter: "var(--codeTooltipParameter, cyan)",
        suffix: "var(--codeTooltipSuffix, pink)",
        docs: "var(--codeTooltipDocs, gray)"
      };

    function dQ(ss) {
      let Qs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;

      function fs(ss, Qs) {
        let fs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const Ts = [];
        for (const ws of ss) {
          let ss;
          ss = "punctuation" === ws.kind ? LQ.text : "parameterName" === ws.kind ? LQ.parameterName : Qs, Ts.push({
            str: ws.text,
            style: {
              color: ss,
              opacity: fs ? .5 : void 0
            }
          })
        }
        return Ts
      }
      const Ts = [];
      if (Ts.push(...fs(ss.prefixDisplayParts, LQ.text)), ss.parameters.length > 0) {
        Ts.push("\n");
        for (let ws = 0; ws < ss.parameters.length; ws++) {
          const Ds = ss.parameters[ws];
          Ts.push("\t"), Ts.push(...fs(Ds.displayParts, LQ.parameter, null !== Qs && ws !== Qs)), Ts.push("\n")
        }
      }
      return Ts.push(...fs(ss.suffixDisplayParts, LQ.suffix)), ss.documentation && (Ts.push("\n\n"), Ts.push(...fs(ss.documentation, LQ.docs))), Ts
    }
    var tQ = function(ss) {
      return ss[ss.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", ss[ss.DuplicateIdentifier = 2300] = "DuplicateIdentifier", ss
    }(tQ || {});
    const JQ = new Set([tQ.DuplicateIdentifier]),
      rQ = new Set([tQ.VariableDefinedElsewhere]),
      uQ = new Set([]),
      IQ = "/index.js";

    function pQ(ss) {
      return "/" + ss
    }

    function xQ(ss, Qs, fs) {
      ss.getSourceFile(Qs) && ss.deleteFile(Qs), ss.createFile(Qs, fs)
    }

    function qQ(ss) {
      return !!ss && ((0, cs.s)(ss) || (0, cs.r)(ss))
    }

    function mQ(ss, Qs, fs) {
      return () => {
        let Ts = [...Qs.languageService.getSemanticDiagnostics(fs), ...Qs.languageService.getSyntacticDiagnostics(fs)];
        return Ts = Ts.filter((ss => !(0, ks.O)(ss.start) && !(0, ks.O)(ss.length) && !JQ.has(ss.code))), ss || (Ts = Ts.filter((ss => !rQ.has(ss.code)))), Ts.map((ss => ({
          from: ss.start,
          to: ss.start + ss.length,
          message: "string" === typeof ss.messageText ? ss.messageText : ss.messageText.messageText,
          severity: uQ.has(ss.code) ? "warning" : "error"
        })))
      }
    }

    function iQ(ss, Qs) {
      return fs => {
        var Ts, ws;
        const Ds = ss.languageService.getCompletionsAtPosition(Qs, fs.pos, {});
        if (!Ds) return {
          from: fs.pos,
          options: []
        };
        let Ks = null !== (Ts = null === (ws = Ds.optionalReplacementSpan) || void 0 === ws ? void 0 : ws.start) && void 0 !== Ts ? Ts : fs.pos;
        if (!Ds.optionalReplacementSpan) {
          const ss = fs.state.doc.sliceString(0, fs.pos);
          for (; Ks > 0 && /[\w$]/.test(ss[Ks - 1]);) Ks--
        }
        return Ds.entries = Ds.entries.filter((ss => ss.kind !== As().ScriptElementKind.warning)), {
          from: Ks,
          options: Ds.entries.map((Ts => {
            var ws, Ds, ls, Fs;
            const vs = ss.languageService.getCompletionEntryDetails(Qs, fs.pos, Ts.name, {}, Ts.source, {}, Ts.data),
              Us = null !== (ws = null === (Ds = Ts.replacementSpan) || void 0 === Ds ? void 0 : Ds.start) && void 0 !== ws ? ws : Ks,
              Hs = Ts.replacementSpan ? Ts.replacementSpan.start + Ts.replacementSpan.length : fs.pos,
              as = null !== (ls = Ts.insertText) && void 0 !== ls ? ls : Ts.name;
            return {
              label: Ts.name,
              detail: null === vs || void 0 === vs ? void 0 : vs.displayParts.map((ss => ss.text)).join(""),
              info: null === vs || void 0 === vs || null === (Fs = vs.documentation) || void 0 === Fs ? void 0 : Fs.map((ss => ss.text)).join(""),
              apply: ss => {
                ss.dispatch({
                  changes: {
                    from: Us,
                    to: Hs,
                    insert: as
                  },
                  selection: {
                    anchor: Us + as.length
                  }
                })
              }
            }
          }))
        }
      }
    }

    function VQ(ss) {
      return Qs => {
        const fs = document.createElement("div");
        fs.className = "CodeEditorTooltip";
        let Ts = !1;
        return queueMicrotask((() => {
          Ts || (ls.render((0, kQ.jsx)(as.e, {
            text: ss
          }), fs), Qs.requestMeasure())
        })), {
          dom: fs,
          destroy() {
            Ts = !0, queueMicrotask((() => {
              ls.unmountComponentAtNode(fs)
            }))
          }
        }
      }
    }

    function EQ(ss, Qs, fs) {
      return Ts => {
        var ws;
        if (!Qs) return [];
        const Ds = null === (ws = Ts.selection.DM[0]) || void 0 === ws ? void 0 : ws.head;
        if (void 0 === Ds) return [];
        const Ks = ss.languageService.getSignatureHelpItems(fs, Ds, {});
        if (!Ks || !Ks.items.length) return [];
        const ls = Ks.applicableSpan.start - Ks.items[0].prefixDisplayParts.map((ss => ss.text)).join("").length,
          Fs = Ks.applicableSpan.start,
          vs = Ts.doc.lineAt(Ds),
          Us = vs.from,
          Hs = Math.min(vs.to, Ds);
        let as, Bs;
        return ls < Us ? (as = Us, Bs = Hs) : (as = ls, Bs = Fs), [{
          pos: as,
          end: Bs,
          above: !1,
          create: VQ(dQ(Ks.items[0], Ks.argumentIndex))
        }]
      }
    }

    function zQ(ss, Qs) {
      return (fs, Ts, ws) => {
        const Ds = ss.languageService.getQuickInfoAtPosition(Qs, Ts);
        if (!Ds) return [];
        const Ks = Ds.textSpan.start,
          ls = Ds.textSpan.start + Ds.textSpan.length;
        if (Ts < Ks || Ts >= ls) return [];
        if (Ds.kind === As().ScriptElementKind.memberFunctionElement || Ds.kind === As().ScriptElementKind.variableElement && "declare" === Ds.kindModifiers) {
          const ss = Ds.displayParts.findIndex((ss => "space" === ss.kind)); - 1 !== ss && (Ds.displayParts = Ds.displayParts.slice(ss));
          const Qs = {
              prefixDisplayParts: [],
              parameters: [],
              suffixDisplayParts: [],
              documentation: []
            },
            fs = Ds.displayParts.findIndex((ss => "punctuation" === ss.kind && "(" === ss.text)); - 1 !== fs && (Qs.prefixDisplayParts = Ds.displayParts.slice(0, fs + 1), Ds.displayParts = Ds.displayParts.slice(fs + 1));
          const Ts = Ds.displayParts.findLastIndex((ss => "punctuation" === ss.kind && ")" === ss.text)); - 1 !== Ts && (Qs.suffixDisplayParts = Ds.displayParts.slice(Ts), Ds.displayParts = Ds.displayParts.slice(0, Ts));
          let ws = 0,
            Fs = [];
          for (const Ks of Ds.displayParts)
            if (hQ.has(Ks.text) ? ws++ : ZQ.has(Ks.text) && ws--, "lineBreak" !== Ks.kind) {
              if ("space" === Ks.kind) {
                if (0 === Fs.length) continue;
                Fs.push({
                  kind: "space",
                  text: " "
                })
              } else Fs.push(Ks);
              0 === ws && "," === Ks.text && (Qs.parameters.push({
                displayParts: Fs
              }), Fs = [])
            } return Fs.length > 0 && Qs.parameters.push({
            displayParts: Fs
          }), Qs.documentation = Ds.documentation, [{
            pos: Ks,
            end: ls,
            above: !0,
            create: VQ(dQ(Qs))
          }]
        }
        const Fs = [];
        for (const ss of Ds.displayParts) Fs.push({
          str: ss.text,
          style: {
            color: LQ.text
          }
        });
        if (Ds.documentation) {
          Fs.push("\n\n");
          for (const ss of Ds.documentation) Fs.push({
            str: ss.text,
            style: {
              color: LQ.docs
            }
          })
        }
        return [{
          pos: Ks,
          end: ls,
          above: !0,
          create: VQ(Fs)
        }]
      }
    }
    const YQ = {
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
      semicolons: As().SemicolonPreference.Insert
    };
    const gQ = Ds.i.define(),
      bQ = {
        lineNumbers: !0,
        tabSize: 4
      };

    function WQ(ss) {
      let {
        isLobbyCode: Qs,
        code: fs,
        onChange: ls,
        canEditCode: as,
        setTemporaryMessage: Os,
        close: ks,
        showTooltips: bs,
        lightMode: Ws,
        collabState: Rs,
        onRemoteDocChange: Ps,
        files: os,
        activePath: Ss,
        pluginName: QQ,
        pluginFile: fQ,
        pluginSource: wQ,
        setActiveDocReplacer: DQ,
        showAiHints: lQ,
        canAiChangeCode: FQ = as
      } = ss;
      const [vQ, UQ] = (0, Ks.useState)(null), HQ = null === Rs || void 0 === Rs ? void 0 : Rs.version, aQ = null === Rs || void 0 === Rs ? void 0 : Rs.clientID, BQ = (0, Ks.useRef)({
        isLobbyCode: Qs,
        files: os,
        code: fs,
        activePath: Ss
      }), OQ = (0, Ks.useRef)(Ps);
      OQ.current = Ps;
      const AQ = (0, Ks.useRef)(null),
        MQ = (0, Ks.useRef)(Rs);
      MQ.current = Rs;
      const yQ = (0, Ks.useRef)(null),
        NQ = (0, Ks.useRef)(null),
        cQ = (0, Ks.useRef)(null),
        GQ = (0, Ks.useRef)(ks);
      GQ.current = ks;
      const jQ = (0, Ks.useRef)(fs);
      jQ.current = fs;
      const hQ = (0, Ks.useRef)(wQ);
      hQ.current = wQ;
      const ZQ = function(ss, Qs, fs, Ts) {
        return fs ? `/plugin-preview/${fs}/${null!==Ts&&void 0!==Ts?Ts:"index.ts"}` : ss ? pQ(null !== Qs && void 0 !== Qs ? Qs : Ns.i) : IQ
      }(Qs, Ss, QQ, fQ);
      (0, Ks.useEffect)((() => {
        !async function() {
          const {
            isLobbyCode: ss,
            files: Qs,
            code: fs,
            activePath: Ts
          } = BQ.current, ws = {
            allowJs: !0,
            checkJs: !1,
            noLib: !0,
            strict: !1,
            module: As().ModuleKind.ESNext,
            moduleResolution: As().ModuleResolutionKind.Bundler,
            target: As().ScriptTarget.ES2015,
            paths: {
              "@bloxd": ["/node_modules/@bloxd/index.d.ts"],
              ...Object.fromEntries(Object.values(ns.i).map((ss => [ss.specifier, [ss.typesVfsPath]])))
            }
          }, Ds = new Map, Ks = [];
          if (ss) {
            const ss = null !== Qs && void 0 !== Qs ? Qs : {
              [Ns.i]: fs || "\n"
            };
            for (const [Qs, fs] of Object.entries(ss)) {
              const ss = pQ(Qs);
              Ds.set(ss, fs || "\n"), Ks.push(ss)
            }
            const ws = pQ(null !== Ts && void 0 !== Ts ? Ts : Ns.i);
            Ds.has(ws) ? Ds.set(ws, fs || "\n") : (Ds.set(ws, fs || "\n"), Ks.push(ws)), Ds.set("/node_modules/@bloxd/index.d.ts", Us.default), Ks.push("/node_modules/@bloxd/index.d.ts");
            for (const Qs of Object.values(ns.i)) {
              Ds.set(Qs.typesVfsPath, Qs.types), Ks.push(Qs.typesVfsPath);
              for (const [ss, fs] of Object.entries(Qs.files)) {
                const Ts = `/plugin-preview/${Qs.name}/${ss}`;
                Ds.set(Ts, fs || "\n"), Ks.push(Ts)
              }
            }
          } else Ds.set(IQ, fs || "\n"), Ks.push(IQ);
          Ds.set("/globals.d.ts", ss ? vs.e : Fs.e), Ds.set("/lib.d.ts", Hs.b), Ks.push("/globals.d.ts", "/lib.d.ts");
          const ls = Bs.b(Ds),
            as = Bs.d(ls, Ks, As(), ws);
          UQ({
            eH: as,
            fsMap: Ds
          })
        }()
      }), []), (0, Ks.useEffect)((() => {
        var ss, Ts;
        if (!vQ || !Qs) return;
        const {
          eH: ws,
          fsMap: Ds
        } = vQ;
        if (function(ss, Qs, fs) {
            const Ts = new Set;
            for (const [ws, Ds] of Object.entries(fs)) {
              const fs = pQ(ws);
              Ts.add(fs);
              const Ks = Ds || "\n";
              Qs.get(fs) !== Ks && (Qs.set(fs, Ks), xQ(ss, fs, Ks))
            }
            for (const ws of [...Qs.keys()]) "/globals.d.ts" === ws || "/lib.d.ts" === ws || ws.startsWith("/node_modules/") || ws.startsWith("/plugin-preview/") || Ts.has(ws) || (Qs.delete(ws), ss.getSourceFile(ws) && ss.deleteFile(ws))
          }(ws, Ds, null !== os && void 0 !== os ? os : {
            [Ns.i]: fs || "\n"
          }), QQ) return void xQ(ws, ZQ, wQ || "\n");
        const Ks = null !== (ss = null === (Ts = AQ.current) || void 0 === Ts ? void 0 : Ts.state.doc.toString()) && void 0 !== ss ? ss : fs;
        xQ(ws, ZQ, Ks || "\n")
      }), [os, Ss, vQ, QQ, wQ, ZQ, fs, Qs]), (0, Ks.useEffect)((() => {
        if (!vQ) return;
        const {
          eH: ss
        } = vQ;
        xQ(ss, ZQ, (QQ ? wQ : fs) || "\n")
      }), [fs, QQ, wQ, ZQ, vQ]), (0, Ks.useEffect)((() => () => {
        NQ.current && (NQ.current(), NQ.current = null)
      }), []), (0, Ks.useEffect)((() => (DQ(((ss, Qs) => {
        if (QQ) return !1;
        const fs = AQ.current,
          Ts = MQ.current,
          ws = Ts ? (0, cs.x)(Ts.docKey) : null;
        if (!fs || !Ts || yQ.current !== Ts.clientID || ss !== ws) return !1;
        const Ds = fs.state.doc.toString();
        return Ds !== Qs && fs.dispatch({
          changes: {
            from: 0,
            to: Ds.length,
            insert: Qs
          }
        }), !0
      })), () => {
        AQ.current = null, yQ.current = null, DQ(null)
      })), [DQ, QQ]);
      const LQ = Qs ? QQ ? null : null !== Ss && void 0 !== Ss ? Ss : Ns.i : nQ.d,
        dQ = TQ(AQ, LQ);
      KQ(AQ, Os), (0, Cs.f)("FormatCode", (() => {
        if (!vQ || !AQ.current || QQ) return;
        const {
          eH: ss,
          fsMap: fs
        } = vQ, Ts = ss.getSourceFile(ZQ).getFullText();
        let ws = 0;
        if (Qs && os)
          for (const [Qs, ls] of Object.entries(os)) Qs !== (null !== Ss && void 0 !== Ss ? Ss : Ns.i) && (ws += ls.length);
        const Ds = function(ss, Qs, fs, Ts, ws) {
          const Ds = ss.languageService.getFormattingEditsForDocument(Ts, YQ);
          if (!Ds.length) return hs.d.error("Code is already formatted.");
          Ds.sort(((ss, Qs) => Qs.span.start - ss.span.start));
          let Ks = ss.getSourceFile(Ts).getFullText();
          for (const ls of Ds) Ks = Ks.slice(0, ls.span.start) + ls.Ml + Ks.slice(ls.span.start + ls.span.length);
          return Ks !== (fs ? (0, Gs.s)(Ks, ws) : (0, Gs.o)(Ks)) ? hs.d.error("Formatting the code will go beyond the character limit.") : hs.d.value(Ks)
        }(ss, 0, Qs, ZQ, ws);
        if (Ds.isError()) return void Os({
          message: Ds.asError().message,
          type: "warning"
        });
        const Ks = Ds.getValue();
        Ks && (AQ.current.dispatch({
          changes: {
            from: 0,
            to: Ts.length,
            insert: Ks
          },
          selection: {
            anchor: Ks.length
          }
        }), xQ(ss, ZQ, Ks), ls(Ks))
      }));
      const tQ = (0, Ks.useMemo)((() => {
        if (!vQ) return [];
        const {
          eH: ss,
          fsMap: fs
        } = vQ;
        ! function(ss, Qs, fs, Ts) {
          if (ss.getSourceFile(fs)) return;
          const ws = Ts || "\n";
          Qs.set(fs, ws), ss.createFile(fs, ws)
        }(ss, fs, ZQ, (QQ ? hQ.current : jQ.current) || "\n");
        const Ks = Qs && qQ(QQ ? null !== fQ && void 0 !== fQ ? fQ : "index.ts" : Ss),
          ls = [(0, ws.c)({
            jsx: !1,
            typescript: Ks
          }), Ds.f.highest(Ds.b.domEventHandlers({
            keydown: ss => "Escape" === ss.key ? (GQ.current(), ss.stopPropagation(), !0) : (ss.stopPropagation(), !1)
          })), (0, Ts.e)({
            override: [iQ(ss, ZQ)]
          }), ds.s.fromClass(class {
            constructor(ss) {
              this.view = ss, this.timeout = null, this.scheduleParse()
            }
            update(ss) {
              (ss.docChanged || ss.viewportChanged) && this.scheduleParse()
            }
            destroy() {
              null !== this.timeout && (clearTimeout(this.timeout), this.timeout = null)
            }
            scheduleParse() {
              null === this.timeout && (this.timeout = setTimeout((() => {
                this.timeout = null;
                const ss = this.view.viewport.to;
                (0, ms.fb)(this.view.state, ss) || (0, ms.D)(this.view, ss, is) || this.scheduleParse()
              }), Vs))
            }
          }), ...sQ, Ds.b.lineWrapping, Ds.l.define({
            create: EQ(ss, bs, ZQ),
            update(Qs, fs) {
              const Ts = fs.effects.some((ss => ss.is(gQ)));
              return fs.docChanged || fs.selection || Ts ? (xQ(ss, ZQ, fs.state.doc.toString() || " "), EQ(ss, bs, ZQ)(fs.state)) : Qs
            },
            provide: ss => Ds.v.computeN([ss], (Qs => Qs.field(ss)))
          }), (0, Ds.u)(zQ(ss, ZQ)), (0, ys.f)(mQ(Qs, ss, ZQ)), Ds.p.fromClass(class {
            constructor(ss) {
              this.view = ss, this.searchPanel = null
            }
            update(ss) {
              const Qs = ss.view.dom.querySelector(".cm-search");
              if (Qs !== this.searchPanel) {
                if (this.searchPanel = Qs, !this.searchPanel) return;
                this.searchPanel.addEventListener("keydown", (ss => {
                  "Escape" === ss.key && (0, Ms.e)(this.view), ss.stopPropagation()
                }))
              }
            }
          })];
        lQ && !QQ && ls.push(CQ(Qs ? null !== Ss && void 0 !== Ss ? Ss : Ns.i : nQ.d, FQ));
        const Fs = MQ.current;
        if (Fs && !QQ) {
          ls.push(... function(ss, Qs, fs, Ts, ws) {
            let Ds = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const Ks = (0, cs.x)(fs),
              ls = ds.s.fromClass(class {
                constructor(ss) {
                  this.view = ss, this.pushing = !1, this.pushTimeout = null, this.pushDelayTimeout = null, this.cursorTimeout = null, this.lastPushTime = 0, this.pulling = !1, this.pullPending = !1, this.lastCursorSent = 0, this.destroyed = !1, this.subToken = void 0, this.subToken = us.k.subscribe("codeCollab", (ss => {
                    ss.docKey === Ks && ss.type === cs.i.Updates && (ss.updates ? this.applyUpdates(ss.updates) : this.pull())
                  })), this.pull()
                }
                applyUpdates(ss) {
                  const Qs = JSON.parse(ss).map((ss => ({
                    clientID: ss.clientID,
                    changes: Ls.ChangeSet.fromJSON(ss.changes)
                  })));
                  Qs.length > 0 && (this.view.dispatch((0, Zs.g)(this.view.state, Qs)), ws && ws(this.view.state.doc.toString())), this.clearPushState(), this.push()
                }
                clearPushState() {
                  this.pushing = !1, this.pushTimeout && (clearTimeout(this.pushTimeout), this.pushTimeout = null), this.pushDelayTimeout && (clearTimeout(this.pushDelayTimeout), this.pushDelayTimeout = null)
                }
                update(ss) {
                  Ds && (ss.docChanged && this.push(), this.sendCursor())
                }
                push() {
                  const ss = (0, Zs.h)(this.view.state);
                  if (this.pushing || !ss.length) return;
                  const Qs = Date.now() - this.lastPushTime;
                  if (Qs < qs) return void(this.pushDelayTimeout || (this.pushDelayTimeout = setTimeout((() => {
                    this.pushDelayTimeout = null, this.push()
                  }), qs - Qs)));
                  this.pushing = !0, this.lastPushTime = Date.now(), this.pushTimeout = setTimeout((() => {
                    this.clearPushState(), this.push()
                  }), ps);
                  const fs = (0, Zs.f)(this.view.state),
                    ws = ss.map((ss => ({
                      clientID: ss.clientID,
                      changes: ss.changes.toJSON()
                    }))),
                    Ds = JSON.stringify(ws);
                  Ds.length <= cs.k ? ts.gameBridge.send("sendCodeCollab", {
                    DQ: cs.e.Push,
                    KQ: Ks,
                    lQ: fs,
                    UQ: Ds
                  }) : (0, Is.postJsonWithMetricsCookiesAndJsonResponse)(`${Ts.gsUrl}/code/collab-push`, rs.p["collab-push"].toBuffer({
                    gameNameWithVariation: Ts.gameNameWithVariation,
                    lobbyName: Ts.lobbyName,
                    docKey: Ks,
                    version: fs,
                    updates: Ds
                  }), {
                    retries: 0
                  }).catch((ss => {
                    console.error("[CodeCollab] HTTP push failed", ss)
                  }))
                }
                pull() {
                  if (this.destroyed) return;
                  if (this.pulling) return void(this.pullPending = !0);
                  this.pulling = !0, this.pullPending = !1;
                  const ss = (0, Zs.f)(this.view.state);
                  (0, Is.postJsonWithMetricsCookiesAndJsonResponse)(`${Ts.gsUrl}/code/collab-pull`, rs.p["collab-pull"].toBuffer({
                    gameNameWithVariation: Ts.gameNameWithVariation,
                    lobbyName: Ts.lobbyName,
                    docKey: Ks,
                    fromVersion: ss
                  }), {
                    retries: 1
                  }).then((ss => {
                    this.destroyed || (ss.fullDoc ? us.k.oU("codeCollabRejoin", {
                      docKey: Ks,
                      doc: ss.fullDoc,
                      version: ss.version
                    }) : this.applyUpdates(ss.updates))
                  })).catch((ss => {
                    console.error("[CodeCollab] Pull failed", ss)
                  })).finally((() => {
                    this.pulling = !1, this.pullPending && this.pull()
                  }))
                }
                sendCursor() {
                  const ss = Date.now();
                  if (ss - this.lastCursorSent < xs) return void(this.cursorTimeout || (this.cursorTimeout = setTimeout((() => {
                    this.cursorTimeout = null, this.sendCursor()
                  }), xs)));
                  this.lastCursorSent = ss;
                  const Qs = this.view.state.selection.main;
                  ts.gameBridge.send("sendCodeCollab", {
                    DQ: cs.e.Cursor,
                    KQ: Ks,
                    AQ: Qs.anchor,
                    MQ: Qs.head
                  })
                }
                destroy() {
                  this.destroyed = !0, us.k.unsubscribe(this.subToken), this.clearPushState(), this.cursorTimeout && clearTimeout(this.cursorTimeout)
                }
              });
            return [(0, Zs.d)({
              startVersion: ss,
              clientID: Qs
            }), ls]
          }(HQ, aQ, Fs.docKey, Fs.httpConfig, (ss => {
            var Qs;
            null === (Qs = OQ.current) || void 0 === Qs || Qs.call(OQ, ss)
          }), as));
          const ss = function(ss, Qs) {
            const fs = (0, cs.x)(ss);
            return {
              extensions: [Xs],
              connect(ss) {
                if (Qs) {
                  const fs = Qs.map((ss => zs.of({
                    playerId: ss.playerId,
                    playerName: ss.playerName,
                    colour: ss.colour,
                    anchor: ss.anchor,
                    head: ss.head,
                    lastMoved: Date.now()
                  })));
                  fs.length > 0 && ss.dispatch({
                    effects: fs
                  })
                }
                const Ts = us.k.subscribe("codeCollab", (Qs => {
                    if (Qs.docKey === fs)
                      if (Qs.type === cs.i.RemoteCursor) ss.dispatch({
                        effects: zs.of({
                          playerId: Qs.playerId,
                          playerName: Qs.playerName,
                          colour: Qs.colour,
                          anchor: Qs.anchor,
                          head: Qs.head,
                          lastMoved: Date.now()
                        })
                      });
                      else if (Qs.type === cs.i.Presence) {
                      const fs = JSON.parse(Qs.peers),
                        Ts = new Set(fs.map((ss => ss.playerId))),
                        ws = ss.state.field(Xs),
                        Ds = [];
                      for (const [ss] of ws.cursors) Ts.has(ss) || Ds.push(Ys.of(ss));
                      Ds.length > 0 && ss.dispatch({
                        effects: Ds
                      })
                    }
                  })),
                  ws = setInterval((() => {
                    ss.dom.isConnected ? ss.dispatch({
                      effects: gs.of(Date.now())
                    }) : clearInterval(ws)
                  }), Es);
                return () => {
                  us.k.unsubscribe(Ts), clearInterval(ws)
                }
              }
            }
          }(Fs.docKey, Fs.existingCursors);
          ls.push(...ss.extensions), cQ.current = ss.connect
        } else cQ.current = null;
        return ls
      }), [Qs, vQ, bs, HQ, aQ, ZQ, Ss, QQ, fQ, as, lQ, FQ]);
      if (!vQ || !Rs && !QQ) return (0, kQ.jsx)("div", {
        className: "CodeEditorContent",
        children: (0, kQ.jsx)(es.c, {})
      });
      const JQ = QQ ? `plugin-${QQ}-${null!==fQ&&void 0!==fQ?fQ:"index.ts"}` : Rs ? `collab-${Rs.clientID}` : `local-${Qs}`;
      return (0, kQ.jsx)(Ds.t, {
        value: QQ ? null !== wQ && void 0 !== wQ ? wQ : "" : fs,
        onChange: ls,
        extensions: tQ,
        className: "CodeEditorContent",
        theme: Ws ? eQ : "dark",
        editable: as && !QQ,
        basicSetup: bQ,
        onCreateEditor: ss => {
          var Qs;
          AQ.current = ss, yQ.current = null !== (Qs = null === Rs || void 0 === Rs ? void 0 : Rs.clientID) && void 0 !== Qs ? Qs : null, dQ(ss), NQ.current && NQ.current(), cQ.current && (NQ.current = cQ.current(ss))
        }
      }, JQ)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);