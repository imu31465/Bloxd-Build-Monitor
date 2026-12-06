export const id = 645;
export const ids = [645];
export const modules = {
  56017: (ss, Cs, ts) => {
    ts.r(Cs), ts.d(Cs, {
      default: () => NC
    });
    var ks = ts(56025),
      os = ts(56076),
      Es = ts(56085),
      Ps = ts(49),
      Os = ts(66),
      zs = ts(56097),
      hs = ts(56105),
      ps = ts(6620),
      xs = ts(56110),
      Ds = ts(2295),
      qs = ts(56113),
      fs = ts(56123),
      Hs = ts.n(fs),
      Ts = ts(56090),
      Ms = ts(56093),
      ws = ts(1778),
      Xs = ts(39919),
      As = ts(727),
      Ss = ts(3840),
      us = ts(38996),
      ns = ts(1762),
      vs = ts(707),
      ls = ts(1455),
      Vs = ts(56166),
      Gs = ts(56034),
      as = ts(56038),
      Fs = ts(2347),
      Bs = ts(2908),
      bs = ts(14),
      cs = ts(1350);
    const Ks = 1e4,
      Rs = 250,
      Ls = 250;
    var gs = ts(56053);
    const Us = 50,
      ys = 100;
    const Ws = 2e3,
      is = Gs.C.define(),
      rs = Gs.C.define(),
      Zs = Gs.C.define();
    class Qs extends as.s {
      constructor(ss, Cs, ts) {
        super(), this.colour = ss, this.playerName = Cs, this.showName = ts
      }
      toDOM() {
        const ss = document.createElement("span");
        ss.className = "cm-remote-cursor-wrapper", ss.style.borderLeftColor = this.colour;
        const Cs = document.createElement("span");
        if (Cs.className = "cm-remote-cursor", Cs.style.borderLeftColor = this.colour, ss.appendChild(Cs), this.showName) {
          const Cs = document.createElement("span");
          Cs.className = "cm-remote-cursor-name", Cs.style.backgroundColor = this.colour, Cs.textContent = this.playerName, ss.appendChild(Cs)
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

    function Is(ss, Cs) {
      const ts = [],
        ks = [];
      for (const [, Ps] of ss) {
        const ss = Cs - Ps.lastMoved < Ws;
        if (ts.push({
            pos: Ps.head,
            decoration: as.b.widget({
              widget: new Qs(Ps.colour, Ps.playerName, ss),
              side: 1
            })
          }), Ps.anchor !== Ps.head) {
          const ss = Math.min(Ps.anchor, Ps.head),
            Cs = Math.max(Ps.anchor, Ps.head);
          ks.push({
            from: ss,
            to: Cs,
            decoration: as.b.mark({
              class: "cm-remote-selection",
              attributes: {
                style: `background-color: ${Ps.colour}33`
              }
            })
          })
        }
      }
      const os = new Gs.w,
        Es = [];
      for (const Ps of ts) Es.push({
        bias: 1,
        deco: Ps.decoration,
        from: Ps.pos,
        to: Ps.pos
      });
      for (const Ps of ks) Es.push({
        bias: 0,
        deco: Ps.decoration,
        from: Ps.from,
        to: Ps.to
      });
      Es.sort(((ss, Cs) => ss.from - Cs.from || ss.deco.startSide - Cs.deco.startSide || ss.bias - Cs.bias));
      for (const Ps of Es) os.add(Ps.from, Ps.to, Ps.deco);
      return os.finish()
    }
    const Ys = Gs.D.define({
      create: () => ({
        cursors: new Map,
        Nk: as.b.none
      }),
      update(ss, Cs) {
        let ts = ss.cursors,
          ks = !1;
        if (Cs.docChanged) {
          const ss = new Map;
          for (const [ks, os] of ts) ss.set(ks, {
            ...os,
            anchor: Cs.changes.mapPos(os.anchor, 1),
            head: Cs.changes.mapPos(os.head, 1)
          });
          ts = ss, ks = !0
        }
        for (const os of Cs.effects)
          if (os.is(is)) {
            if (!Number.isInteger(os.value.anchor) || !Number.isInteger(os.value.head)) {
              console.warn(`Code Editor: ignored player ${os.value.playerId}'s cursor at ${os.value.anchor}-${os.value.head}`);
              continue
            }
            const Es = Cs.state.doc.length,
              Ps = {
                ...os.value,
                anchor: Math.min(os.value.anchor, Es),
                head: Math.min(os.value.head, Es)
              };
            ts === ss.cursors && (ts = new Map(ts)), ts.set(Ps.playerId, Ps), ks = !0
          } else os.is(rs) ? ts.has(os.value) && (ts === ss.cursors && (ts = new Map(ts)), ts.delete(os.value), ks = !0) : os.is(Zs) && (ks = !0);
        return ks ? {
          cursors: ts,
          Nk: Is(ts, Date.now())
        } : ss
      },
      provide: ss => as.i.Nk.from(ss, (ss => ss.Nk))
    });
    const ds = Gs.C.define(),
      es = as.b.mark({
        class: "CodeInsertFlash"
      }),
      Ns = Gs.D.define({
        create: () => as.b.none,
        update(ss, Cs) {
          let ts = ss.map(Cs.changes);
          for (const ks of Cs.effects) ks.is(ds) && (ts = ks.value ? as.b.set(es.range(ks.value.from, ks.value.to)) : as.b.none);
          return ts
        },
        provide: ss => as.i.Nk.from(ss)
      }),
      ms = Gs.D.define({
        create: () => !1,
        update: (ss, Cs) => ss || void 0 !== Cs.annotation(Gs.J.userEvent) && !Cs.annotation(Gs.J.remote)
      }),
      sC = [Ns, ms];

    function CC(ss) {
      return ss.field(ms)
    }
    const tC = 3e4;

    function kC(ss, Cs) {
      const ts = (0, Ps.useRef)(null);
      (0, Ps.useEffect)((() => {
        var ss;
        (null === (ss = ts.current) || void 0 === ss ? void 0 : ss.path) !== Cs && (ts.current = null)
      }), [Cs]);
      const ks = ss => {
        var ks;
        const os = ts.current;
        if (null === ss || void 0 === ss || !ss.dom.isConnected || !os || os.path !== Cs) return;
        ts.current = null;
        const {
          Gx: Ps
        } = os;
        if (Ps && null !== Ps.text && performance.now() - Ps.at < tC) {
          const Cs = function(ss, Cs) {
            if (ss === Cs) return null;
            const ts = Math.min(ss.length, Cs.length);
            let ks = 0;
            for (; ks < ts && ss[ks] === Cs[ks];) ks++;
            let os = 0;
            for (; os < ts - ks && ss[ss.length - 1 - os] === Cs[Cs.length - 1 - os];) os++;
            return {
              from: ks,
              to: ss.length - os,
              insert: Cs.slice(ks, Cs.length - os)
            }
          }(ss.state.doc.toString(), Ps.text);
          null !== Cs && ss.dispatch({
            changes: Cs,
            userEvent: Ps.placed ? "input" : void 0
          })
        }
        const {
          doc: Os
        } = ss.state, zs = Os.line(Math.min(Math.max(os.line, 1), Os.lines)), hs = zs.from + Math.min(null !== (ks = os.column) && void 0 !== ks ? ks : 0, zs.length);
        ss.dispatch({
          selection: {
            anchor: hs
          },
          effects: Es.d.scrollIntoView(hs, {
            y: "center"
          }),
          userEvent: null !== Ps && void 0 !== Ps && Ps.placed ? "select" : void 0
        }), !1 !== (null === Ps || void 0 === Ps ? void 0 : Ps.focused) && ss.focus()
      };
      return (0, ns.e)("CodeEditorGoToLine", (Cs => {
        ts.current = Cs, ks(ss.current)
      })), (0, ns.e)("CodeEditorKeepEdits", (() => {
        const ks = ss.current;
        if (null === ks || !ks.dom.isConnected || null === Cs) return;
        const {
          doc: os,
          selection: Es
        } = ks.state, {
          head: Ps
        } = Es.main, Os = os.lineAt(Ps), zs = {
          text: (0, Vs.k)(ks.state).length > 0 ? os.toString() : null,
          at: performance.now(),
          focused: ks.hasFocus,
          placed: CC(ks.state)
        };
        ts.current = {
          path: Cs,
          line: Os.number,
          column: Ps - Os.from,
          Gx: zs
        }
      })), ss => {
        var os;
        const Es = ts.current;
        !1 === (null === Es || void 0 === Es || null === (os = Es.Gx) || void 0 === os ? void 0 : os.focused) && Es.path === Cs || ss.focus(), ks(ss)
      }
    }
    var oC = ts(5742),
      EC = ts(1428);

    function PC(ss, Cs) {
      const {
        t: ts
      } = (0, EC.F)();
      (0, ns.e)("CodeEditorInsertText", (ks => {
        let {
          text: os,
          focus: Es
        } = ks;
        const Ps = ss.current,
          Os = null !== Ps && void 0 !== Ps && Ps.dom.isConnected ? function(ss, Cs) {
            if (!CC(ss)) return null;
            const {
              from: ts,
              to: ks
            } = ss.selection.main, os = ts + Cs.length;
            return {
              changes: {
                from: ts,
                to: ks,
                insert: Cs
              },
              selection: {
                anchor: os
              },
              effects: [as.i.scrollIntoView(os, {
                y: "center"
              }), ds.of({
                from: ts,
                to: os
              })],
              userEvent: "input"
            }
          }(Ps.state, os) : null;
        null !== Ps && null !== Os ? (Ps.dispatch(Os), Es && Ps.focus(), setTimeout((() => {
          Ps.dom.isConnected && Ps.dispatch({
            effects: ds.of(null)
          })
        }), 1500)) : (0, oC.e)(os).then((() => {
          Cs({
            message: ts("codeEditorWorld:pickCopied", {
              coords: os
            }),
            type: "success"
          })
        }), (ss => {
          console.error("Pick could not copy the coordinates", ss), Cs({
            message: ts("codeEditorWorld:pickPlaceCursor", {
              coords: os
            }),
            type: "warning"
          })
        }))
      }))
    }
    var OC = ts(56067);
    const zC = "#e45649",
      hC = "#383a42",
      pC = "#696c77",
      xC = "#986801",
      DC = "#e5e5e6",
      qC = "#fafafa",
      fC = "#eaeaeb",
      HC = "#526fff",
      TC = as.i.theme({
        "&": {
          color: hC,
          backgroundColor: qC
        },
        ".cm-content": {
          caretColor: HC
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: HC
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: "#d7d8de"
        },
        ".cm-panels": {
          backgroundColor: "#f0f0f1",
          color: hC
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
          backgroundColor: qC,
          color: pC,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: DC
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#555"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: fC
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: fC,
          borderBottomColor: fC
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: DC,
            color: hC
          }
        }
      }, {
        dark: !1
      }),
      MC = gs.e.define([{
        tag: OC.i.keyword,
        color: "#a626a4"
      }, {
        tag: [OC.i.name, OC.i.deleted, OC.i.character, OC.i.propertyName, OC.i.macroName],
        color: zC
      }, {
        tag: [OC.i.function(OC.i.variableName), OC.i.labelName],
        color: "#4078f2"
      }, {
        tag: [OC.i.color, OC.i.constant(OC.i.name), OC.i.standard(OC.i.name)],
        color: xC
      }, {
        tag: [OC.i.definition(OC.i.name), OC.i.separator],
        color: hC
      }, {
        tag: [OC.i.typeName, OC.i.className, OC.i.number, OC.i.changed, OC.i.annotation, OC.i.modifier, OC.i.self, OC.i.namespace],
        color: "#c18401"
      }, {
        tag: [OC.i.operator, OC.i.operatorKeyword, OC.i.url, OC.i.escape, OC.i.regexp, OC.i.link, OC.i.special(OC.i.string)],
        color: "#0184bc"
      }, {
        tag: [OC.i.meta, OC.i.comment],
        color: pC
      }, {
        tag: OC.i.strong,
        fontWeight: "bold"
      }, {
        tag: OC.i.emphasis,
        fontStyle: "italic"
      }, {
        tag: OC.i.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: OC.i.link,
        color: pC,
        textDecoration: "underline"
      }, {
        tag: OC.i.heading,
        fontWeight: "bold",
        color: zC
      }, {
        tag: [OC.i.atom, OC.i.bool, OC.i.special(OC.i.variableName)],
        color: xC
      }, {
        tag: [OC.i.processingInstruction, OC.i.string, OC.i.inserted],
        color: "#50a14f"
      }, {
        tag: OC.i.invalid,
        color: "#000000"
      }]),
      wC = [TC, (0, gs.$)(MC)];
    var XC = ts(39998),
      AC = ts(56174);
    const SC = Es.i.define(),
      uC = Es.k.define({
        create: () => !1,
        update(ss, Cs) {
          for (const ts of Cs.effects) ts.is(SC) && (ss = ts.value);
          return ss
        }
      }),
      nC = [{
        action: "explain",
        label: "Explain this"
      }, {
        action: "fix",
        label: "Fix this"
      }, {
        action: "change",
        label: "Change this\u2026"
      }];

    function vC(ss, Cs) {
      return [uC, Es.m.fromClass(class {
        constructor(ss) {
          this.view = ss, this.onDown = ss => {
            const Cs = ss.target instanceof Element && null !== ss.target.closest(".cm-tooltip");
            0 !== ss.button || Cs || this.view.state.field(uC) || this.view.dispatch({
              effects: SC.of(!0)
            })
          }, this.onUp = () => {
            this.view.state.field(uC) && this.view.dispatch({
              effects: SC.of(!1)
            })
          }, ss.dom.addEventListener("mousedown", this.onDown), document.addEventListener("mouseup", this.onUp), window.addEventListener("blur", this.onUp)
        }
        destroy() {
          this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
        }
      }), Es.v.compute(["selection", uC], (ts => function(ss, Cs, ts) {
        const ks = ss.selection.main;
        return ks.empty || ss.field(uC) || ss.sliceDoc(ks.from, ks.to).trim().length < 2 ? null : {
          pos: ks.from,
          above: !0,
          create: ss => {
            const ks = document.createElement("div");
            ks.className = "CodeSelectionActions", ks.setAttribute("role", "toolbar"), ks.setAttribute("aria-label", "AI Helper: picked code");
            for (const {
                action: os,
                label: Es
              }
              of nC) {
              if (!ts && "explain" !== os) continue;
              const Ps = document.createElement("button");
              Ps.type = "button", Ps.textContent = Es, "change" !== os && (Ps.title = AC.c, Ps.dataset.asksAi = "true"), Ps.addEventListener("mousedown", (ss => {
                ss.preventDefault()
              })), Ps.addEventListener("click", (() => {
                const ts = ss.state.selection.main;
                if (ts.empty) return;
                const ks = {
                  action: os,
                  path: Cs,
                  fromLine: ss.state.doc.lineAt(ts.from).number,
                  toLine: ss.state.doc.lineAt(ts.to > ts.from && ss.state.doc.lineAt(ts.to).from === ts.to ? ts.to - 1 : ts.to).number,
                  text: ss.state.sliceDoc(ts.from, ts.to)
                };
                bs.j.vx("WorldCodeAiSelection", ks), ss.dispatch({
                  selection: {
                    anchor: ts.to
                  }
                })
              })), ks.appendChild(Ps)
            }
            return {
              dom: ks
            }
          }
        }
      }(ts, ss, Cs)))]
    }

    function lC(ss, Cs, ts) {
      const ks = ts || "\n",
        os = ss.getSourceFile(Cs);
      (null === os || void 0 === os ? void 0 : os.text) !== ks && (os && ss.deleteFile(Cs), ss.createFile(Cs, ks))
    }
    const VC = new WeakMap;

    function GC(ss, Cs) {
      let ts;
      const ks = new Map;
      return os => {
        var Es, Ps, Os;
        null === (Es = ts) || void 0 === Es || Es.disconnect(), ts = new FC;
        const zs = ts.whenVisible,
          hs = ss.languageService.getCompletionsAtPosition(Cs, os.pos, {}),
          ps = ss.getSourceFile(Cs);
        if (!hs) return {
          from: os.pos,
          options: []
        };
        let xs = null !== (Ps = null === (Os = hs.optionalReplacementSpan) || void 0 === Os ? void 0 : Os.start) && void 0 !== Ps ? Ps : os.pos;
        if (!hs.optionalReplacementSpan) {
          const ss = os.state.doc.sliceString(0, os.pos);
          for (; xs > 0 && /[\w$]/.test(ss[xs - 1]);) xs--
        }
        const Ds = hs.entries.filter((ss => ss.kind !== Hs().ScriptElementKind.warning));
        return {
          from: xs,
          options: Ds.map((ts => {
            var Es, Ps, Os, hs;
            const Ds = null !== (Es = null === (Ps = ts.replacementSpan) || void 0 === Ps ? void 0 : Ps.start) && void 0 !== Es ? Es : xs,
              qs = ts.replacementSpan ? ts.replacementSpan.start + ts.replacementSpan.length : os.pos,
              fs = null !== (Os = ts.insertText) && void 0 !== Os ? Os : ts.name;
            let Ts;
            const Ms = () => (Ts || ss.getSourceFile(Cs) !== ps || (Ts = ss.languageService.getCompletionEntryDetails(Cs, os.pos, ts.name, {}, ts.source, {}, ts.data)), Ts),
              ws = {
                label: ts.name,
                info: () => {
                  var ss;
                  const Cs = Hs().displayPartsToString(null === (ss = Ms()) || void 0 === ss ? void 0 : ss.documentation);
                  return Cs ? document.createTextNode(Cs) : null
                },
                apply: ss => {
                  ss.dispatch({
                    changes: {
                      from: Ds,
                      to: qs,
                      insert: fs
                    },
                    selection: {
                      anchor: Ds + fs.length
                    }
                  })
                }
              };
            return VC.set(ws, {
              details: Ms,
              whenVisible: zs,
              knownType: ks,
              typeKey: `${ts.name}\0${null!==(hs=ts.source)&&void 0!==hs?hs:""}`
            }), ws
          }))
        }
      }
    }
    const aC = {
      position: 80,
      render(ss) {
        const Cs = VC.get(ss);
        if (!Cs) return null;
        const ts = document.createElement("span");
        return ts.className = "cm-completionDetail", ts.textContent = Cs.knownType.get(Cs.typeKey) || "\xa0", Cs.whenVisible(ts, (() => {
          const ss = Cs.details();
          if (ss) {
            const ks = Hs().displayPartsToString(ss.displayParts);
            Cs.knownType.set(Cs.typeKey, ks), ts.textContent = ks || "\xa0"
          }
        })), ts
      }
    };
    class FC {
      constructor() {
        this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((ss => {
          for (const ks of ss) {
            var Cs, ts;
            if (ks.isIntersecting) null === (Cs = this.observer) || void 0 === Cs || Cs.unobserve(ks.target), null === (ts = this.callbacks.get(ks.target)) || void 0 === ts || ts()
          }
        })), this.whenVisible = (ss, Cs) => {
          this.observer ? (this.callbacks.set(ss, Cs), this.observer.observe(ss)) : Cs()
        }
      }
      disconnect() {
        var ss;
        null === (ss = this.observer) || void 0 === ss || ss.disconnect()
      }
    }
    var BC = ts(1516);
    const bC = new Set(["(", "{", "[", "<"]),
      cC = new Set([")", "}", "]", ">"]),
      KC = {
        text: "var(--codeTooltipText, white)",
        parameterName: "var(--codeTooltipParameterName, orange)",
        parameter: "var(--codeTooltipParameter, cyan)",
        suffix: "var(--codeTooltipSuffix, pink)",
        docs: "var(--codeTooltipDocs, gray)"
      };

    function RC(ss) {
      let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;

      function ts(ss, Cs) {
        let ts = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const ks = [];
        for (const os of ss) {
          let ss;
          ss = "punctuation" === os.kind ? KC.text : "parameterName" === os.kind ? KC.parameterName : Cs, ks.push({
            str: os.text,
            style: {
              color: ss,
              opacity: ts ? .5 : void 0
            }
          })
        }
        return ks
      }
      const ks = [];
      if (ks.push(...ts(ss.prefixDisplayParts, KC.text)), ss.parameters.length > 0) {
        ks.push("\n");
        for (let os = 0; os < ss.parameters.length; os++) {
          const Es = ss.parameters[os];
          ks.push("\t"), ks.push(...ts(Es.displayParts, KC.parameter, null !== Cs && os !== Cs)), ks.push("\n")
        }
      }
      return ks.push(...ts(ss.suffixDisplayParts, KC.suffix)), ss.documentation && (ks.push("\n\n"), ks.push(...ts(ss.documentation, KC.docs))), ks
    }
    var LC = function(ss) {
      return ss[ss.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", ss[ss.DuplicateIdentifier = 2300] = "DuplicateIdentifier", ss
    }(LC || {});
    const gC = new Set([LC.DuplicateIdentifier]),
      UC = new Set([LC.VariableDefinedElsewhere]),
      yC = new Set([]),
      WC = "/index.js";

    function iC(ss) {
      return "/" + ss
    }

    function rC(ss) {
      return !!ss && ((0, Ss.o)(ss) || (0, Ss.l)(ss))
    }

    function ZC(ss, Cs, ts) {
      return () => {
        let ks = [...Cs.languageService.getSemanticDiagnostics(ts), ...Cs.languageService.getSyntacticDiagnostics(ts)];
        return ks = ks.filter((ss => !(0, vs.N)(ss.start) && !(0, vs.N)(ss.length) && !gC.has(ss.code))), ss || (ks = ks.filter((ss => !UC.has(ss.code)))), ks.map((ss => ({
          from: ss.start,
          to: ss.start + ss.length,
          message: "string" === typeof ss.messageText ? ss.messageText : ss.messageText.messageText,
          severity: yC.has(ss.code) ? "warning" : "error"
        })))
      }
    }

    function QC(ss) {
      return Cs => {
        const ts = document.createElement("div");
        ts.className = "CodeEditorTooltip";
        let ks = !1;
        return queueMicrotask((() => {
          ks || (Os.render((0, BC.jsx)(Ds.c, {
            text: ss
          }), ts), Cs.requestMeasure())
        })), {
          dom: ts,
          destroy() {
            ks = !0, queueMicrotask((() => {
              Os.unmountComponentAtNode(ts)
            }))
          }
        }
      }
    }

    function JC(ss, Cs, ts) {
      return ks => {
        var os;
        if (!Cs) return [];
        const Es = null === (os = ks.selection.LT[0]) || void 0 === os ? void 0 : os.head;
        if (void 0 === Es) return [];
        const Ps = ss.languageService.getSignatureHelpItems(ts, Es, {});
        if (!Ps || !Ps.items.length) return [];
        const Os = Ps.applicableSpan.start - Ps.items[0].prefixDisplayParts.map((ss => ss.text)).join("").length,
          zs = Ps.applicableSpan.start,
          hs = ks.doc.lineAt(Es),
          ps = hs.from,
          xs = Math.min(hs.to, Es);
        let Ds, qs;
        return Os < ps ? (Ds = ps, qs = xs) : (Ds = Os, qs = zs), [{
          pos: Ds,
          end: qs,
          above: !1,
          create: QC(RC(Ps.items[0], Ps.argumentIndex))
        }]
      }
    }

    function IC(ss, Cs) {
      return (ts, ks, os) => {
        const Es = ss.languageService.getQuickInfoAtPosition(Cs, ks);
        if (!Es) return [];
        const Ps = Es.textSpan.start,
          Os = Es.textSpan.start + Es.textSpan.length;
        if (ks < Ps || ks >= Os) return [];
        if (Es.kind === Hs().ScriptElementKind.memberFunctionElement || Es.kind === Hs().ScriptElementKind.variableElement && "declare" === Es.kindModifiers) {
          const ss = Es.displayParts.findIndex((ss => "space" === ss.kind)); - 1 !== ss && (Es.displayParts = Es.displayParts.slice(ss));
          const Cs = {
              prefixDisplayParts: [],
              parameters: [],
              suffixDisplayParts: [],
              documentation: []
            },
            ts = Es.displayParts.findIndex((ss => "punctuation" === ss.kind && "(" === ss.text)); - 1 !== ts && (Cs.prefixDisplayParts = Es.displayParts.slice(0, ts + 1), Es.displayParts = Es.displayParts.slice(ts + 1));
          const ks = Es.displayParts.findLastIndex((ss => "punctuation" === ss.kind && ")" === ss.text)); - 1 !== ks && (Cs.suffixDisplayParts = Es.displayParts.slice(ks), Es.displayParts = Es.displayParts.slice(0, ks));
          let os = 0,
            zs = [];
          for (const Ps of Es.displayParts)
            if (bC.has(Ps.text) ? os++ : cC.has(Ps.text) && os--, "lineBreak" !== Ps.kind) {
              if ("space" === Ps.kind) {
                if (0 === zs.length) continue;
                zs.push({
                  kind: "space",
                  text: " "
                })
              } else zs.push(Ps);
              0 === os && "," === Ps.text && (Cs.parameters.push({
                displayParts: zs
              }), zs = [])
            } return zs.length > 0 && Cs.parameters.push({
            displayParts: zs
          }), Cs.documentation = Es.documentation, [{
            pos: Ps,
            end: Os,
            above: !0,
            create: QC(RC(Cs))
          }]
        }
        const zs = [];
        for (const ss of Es.displayParts) zs.push({
          str: ss.text,
          style: {
            color: KC.text
          }
        });
        if (Es.documentation) {
          zs.push("\n\n");
          for (const ss of Es.documentation) zs.push({
            str: ss.text,
            style: {
              color: KC.docs
            }
          })
        }
        return [{
          pos: Ps,
          end: Os,
          above: !0,
          create: QC(zs)
        }]
      }
    }
    const YC = {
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
      semicolons: Hs().SemicolonPreference.Insert
    };
    const dC = Es.i.define(),
      eC = {
        lineNumbers: !0,
        tabSize: 4
      };

    function NC(ss) {
      let {
        isLobbyCode: Cs,
        code: ts,
        onChange: Os,
        canEditCode: Ds,
        setTemporaryMessage: fs,
        close: vs,
        showTooltips: Qs,
        lightMode: Is,
        collabState: ds,
        onRemoteDocChange: es,
        files: Ns,
        activePath: ms,
        pluginName: CC,
        pluginFile: tC,
        pluginSource: oC,
        setActiveDocReplacer: EC,
        showAiHints: OC,
        canAiChangeCode: zC = Ds
      } = ss;
      const [hC, pC] = (0, Ps.useState)(null), xC = null === ds || void 0 === ds ? void 0 : ds.version, DC = null === ds || void 0 === ds ? void 0 : ds.clientID, qC = (0, Ps.useRef)({
        isLobbyCode: Cs,
        files: Ns,
        code: ts,
        activePath: ms
      }), fC = (0, Ps.useRef)(es);
      fC.current = es;
      const HC = (0, Ps.useRef)(null),
        TC = (0, Ps.useRef)(ds);
      TC.current = ds;
      const MC = (0, Ps.useRef)(null),
        AC = (0, Ps.useRef)(null),
        SC = (0, Ps.useRef)(null),
        uC = (0, Ps.useRef)(vs);
      uC.current = vs;
      const nC = (0, Ps.useRef)(ts);
      nC.current = ts;
      const VC = (0, Ps.useRef)(oC);
      VC.current = oC;
      const FC = function(ss, Cs, ts, ks) {
        return ts ? `/plugin-preview/${ts}/${null!==ks&&void 0!==ks?ks:"index.ts"}` : ss ? iC(null !== Cs && void 0 !== Cs ? Cs : As.k) : WC
      }(Cs, ms, CC, tC);
      (0, Ps.useEffect)((() => {
        !async function() {
          const {
            isLobbyCode: ss,
            files: Cs,
            code: ts,
            activePath: ks
          } = qC.current, os = {
            allowJs: !0,
            checkJs: !1,
            noLib: !0,
            strict: !1,
            module: Hs().ModuleKind.ESNext,
            moduleResolution: Hs().ModuleResolutionKind.Bundler,
            target: Hs().ScriptTarget.ES2015,
            paths: {
              "@bloxd": ["/node_modules/@bloxd/index.d.ts"],
              ...Object.fromEntries(Object.values(Xs.d).map((ss => [ss.specifier, [ss.typesVfsPath]])))
            }
          }, Es = new Map, Ps = [];
          if (ss) {
            const ss = null !== Cs && void 0 !== Cs ? Cs : {
              [As.k]: ts || "\n"
            };
            for (const [Cs, ts] of Object.entries(ss)) {
              const ss = iC(Cs);
              Es.set(ss, ts || "\n"), Ps.push(ss)
            }
            const os = iC(null !== ks && void 0 !== ks ? ks : As.k);
            Es.has(os) ? Es.set(os, ts || "\n") : (Es.set(os, ts || "\n"), Ps.push(os)), Es.set("/node_modules/@bloxd/index.d.ts", ps.default), Ps.push("/node_modules/@bloxd/index.d.ts");
            for (const Cs of Object.values(Xs.d)) {
              Es.set(Cs.typesVfsPath, Cs.types), Ps.push(Cs.typesVfsPath);
              for (const [ss, ts] of Object.entries(Cs.files)) {
                const ks = `/plugin-preview/${Cs.name}/${ss}`;
                Es.set(ks, ts || "\n"), Ps.push(ks)
              }
            }
          } else Es.set(WC, ts || "\n"), Ps.push(WC);
          Es.set("/globals.d.ts", ss ? hs.c : zs.d), Es.set("/lib.d.ts", xs.e), Ps.push("/globals.d.ts", "/lib.d.ts");
          const Os = qs.c(Es),
            Ds = qs.g(Os, Ps, Hs(), os);
          pC({
            Yx: Ds,
            fsMap: Es
          })
        }()
      }), []), (0, Ps.useEffect)((() => {
        var ss, ks;
        if (!hC || !Cs) return;
        const {
          Yx: os,
          fsMap: Es
        } = hC;
        if (function(ss, Cs, ts) {
            const ks = new Set;
            for (const [os, Es] of Object.entries(ts)) {
              const ts = iC(os);
              ks.add(ts);
              const Ps = Es || "\n";
              Cs.get(ts) !== Ps && (Cs.set(ts, Ps), lC(ss, ts, Ps))
            }
            for (const os of [...Cs.keys()]) "/globals.d.ts" === os || "/lib.d.ts" === os || os.startsWith("/node_modules/") || os.startsWith("/plugin-preview/") || ks.has(os) || (Cs.delete(os), ss.getSourceFile(os) && ss.deleteFile(os))
          }(os, Es, null !== Ns && void 0 !== Ns ? Ns : {
            [As.k]: ts || "\n"
          }), CC) return void lC(os, FC, oC || "\n");
        const Ps = null !== (ss = null === (ks = HC.current) || void 0 === ks ? void 0 : ks.state.doc.toString()) && void 0 !== ss ? ss : ts;
        lC(os, FC, Ps || "\n")
      }), [Ns, ms, hC, CC, oC, FC, ts, Cs]), (0, Ps.useEffect)((() => {
        if (!hC) return;
        const {
          Yx: ss
        } = hC;
        lC(ss, FC, (CC ? oC : ts) || "\n")
      }), [ts, CC, oC, FC, hC]), (0, Ps.useEffect)((() => () => {
        AC.current && (AC.current(), AC.current = null)
      }), []), (0, Ps.useEffect)((() => (EC(((ss, Cs) => {
        if (CC) return !1;
        const ts = HC.current,
          ks = TC.current,
          os = ks ? (0, Ss.v)(ks.docKey) : null;
        if (!ts || !ks || MC.current !== ks.clientID || ss !== os) return !1;
        const Es = ts.state.doc.toString();
        return Es !== Cs && ts.dispatch({
          changes: {
            from: 0,
            to: Es.length,
            insert: Cs
          }
        }), !0
      })), () => {
        HC.current = null, MC.current = null, EC(null)
      })), [EC, CC]);
      const bC = Cs ? CC ? null : null !== ms && void 0 !== ms ? ms : As.k : XC.d,
        cC = kC(HC, bC);
      PC(HC, fs), (0, ns.e)("FormatCode", (() => {
        if (!hC || !HC.current || CC) return;
        const {
          Yx: ss,
          fsMap: ts
        } = hC, ks = ss.getSourceFile(FC).getFullText();
        let os = 0;
        if (Cs && Ns)
          for (const [Cs, Os] of Object.entries(Ns)) Cs !== (null !== ms && void 0 !== ms ? ms : As.k) && (os += Os.length);
        const Es = function(ss, Cs, ts, ks, os) {
          const Es = ss.languageService.getFormattingEditsForDocument(ks, YC);
          if (!Es.length) return ls.e.error("Code is already formatted.");
          Es.sort(((ss, Cs) => Cs.span.start - ss.span.start));
          let Ps = ss.getSourceFile(ks).getFullText();
          for (const Os of Es) Ps = Ps.slice(0, Os.span.start) + Os.hz + Ps.slice(Os.span.start + Os.span.length);
          return Ps !== (ts ? (0, us.n)(Ps, os) : (0, us.l)(Ps)) ? ls.e.error("Formatting the code will go beyond the character limit.") : ls.e.value(Ps)
        }(ss, 0, Cs, FC, os);
        if (Es.isError()) return void fs({
          message: Es.asError().message,
          type: "warning"
        });
        const Ps = Es.getValue();
        Ps && (HC.current.dispatch({
          changes: {
            from: 0,
            to: ks.length,
            insert: Ps
          },
          selection: {
            anchor: Ps.length
          }
        }), lC(ss, FC, Ps), Os(Ps))
      }));
      const KC = (0, Ps.useMemo)((() => {
        if (!hC) return [];
        const {
          Yx: ss,
          fsMap: ts
        } = hC;
        ! function(ss, Cs, ts, ks) {
          if (ss.getSourceFile(ts)) return;
          const os = ks || "\n";
          Cs.set(ts, os), ss.createFile(ts, os)
        }(ss, ts, FC, (CC ? VC.current : nC.current) || "\n");
        const Ps = Cs && rC(CC ? null !== tC && void 0 !== tC ? tC : "index.ts" : ms),
          Os = [(0, os.b)({
            jsx: !1,
            typescript: Ps
          }), Es.g.highest(Es.d.domEventHandlers({
            keydown: ss => "Escape" === ss.key ? (uC.current(), ss.stopPropagation(), !0) : (ss.stopPropagation(), !1)
          })), (0, ks.e)({
            override: [GC(ss, FC)],
            addToOptions: [aC]
          }), as.p.fromClass(class {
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
                (0, gs.cb)(this.view.state, ss) || (0, gs.G)(this.view, ss, Us) || this.scheduleParse()
              }), ys))
            }
          }), ...sC, Es.d.lineWrapping, Es.k.define({
            create: JC(ss, Qs, FC),
            update(Cs, ts) {
              const ks = ts.effects.some((ss => ss.is(dC)));
              return ts.docChanged || ts.selection || ks ? (lC(ss, FC, ts.state.doc.toString()), JC(ss, Qs, FC)(ts.state)) : Cs
            },
            provide: ss => Es.v.computeN([ss], (Cs => Cs.field(ss)))
          }), (0, Es.s)(IC(ss, FC)), (0, Ms.h)(ZC(Cs, ss, FC)), Es.m.fromClass(class {
            constructor(ss) {
              this.view = ss, this.searchPanel = null
            }
            update(ss) {
              const Cs = ss.view.dom.querySelector(".cm-search");
              if (Cs !== this.searchPanel) {
                if (this.searchPanel = Cs, !this.searchPanel) return;
                this.searchPanel.addEventListener("keydown", (ss => {
                  "Escape" === ss.key && (0, Ts.d)(this.view), ss.stopPropagation()
                }))
              }
            }
          })];
        OC && !CC && Os.push(vC(Cs ? null !== ms && void 0 !== ms ? ms : As.k : XC.d, zC));
        const zs = TC.current;
        if (zs && !CC) {
          Os.push(... function(ss, Cs, ts, ks, os) {
            let Es = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const Ps = (0, Ss.v)(ts),
              Os = as.p.fromClass(class {
                constructor(ss) {
                  this.view = ss, this.pushing = !1, this.pushTimeout = null, this.pushDelayTimeout = null, this.cursorTimeout = null, this.lastPushTime = 0, this.pulling = !1, this.pullPending = !1, this.lastCursorSent = 0, this.destroyed = !1, this.subToken = void 0, this.subToken = bs.j.subscribe("codeCollab", (ss => {
                    ss.docKey === Ps && ss.type === Ss.g.Updates && (ss.updates ? this.applyUpdates(ss.updates) : this.pull())
                  })), this.pull()
                }
                applyUpdates(ss) {
                  const Cs = JSON.parse(ss).map((ss => ({
                    clientID: ss.clientID,
                    changes: Gs.ChangeSet.fromJSON(ss.changes)
                  })));
                  Cs.length > 0 && (this.view.dispatch((0, Vs.i)(this.view.state, Cs)), os && os(this.view.state.doc.toString())), this.clearPushState(), this.push()
                }
                clearPushState() {
                  this.pushing = !1, this.pushTimeout && (clearTimeout(this.pushTimeout), this.pushTimeout = null), this.pushDelayTimeout && (clearTimeout(this.pushDelayTimeout), this.pushDelayTimeout = null)
                }
                update(ss) {
                  Es && (ss.docChanged && this.push(), this.sendCursor())
                }
                push() {
                  const ss = (0, Vs.k)(this.view.state);
                  if (this.pushing || !ss.length) return;
                  const Cs = Date.now() - this.lastPushTime;
                  if (Cs < Ls) return void(this.pushDelayTimeout || (this.pushDelayTimeout = setTimeout((() => {
                    this.pushDelayTimeout = null, this.push()
                  }), Ls - Cs)));
                  this.pushing = !0, this.lastPushTime = Date.now(), this.pushTimeout = setTimeout((() => {
                    this.clearPushState(), this.push()
                  }), Ks);
                  const ts = (0, Vs.h)(this.view.state),
                    os = ss.map((ss => ({
                      clientID: ss.clientID,
                      changes: ss.changes.toJSON()
                    }))),
                    Es = JSON.stringify(os);
                  Es.length <= Ss.i ? Fs.gameBridge.send("sendCodeCollab", {
                    GE: Ss.c.Push,
                    aE: Ps,
                    FE: ts,
                    KE: Es
                  }) : (0, cs.postJsonWithMetricsCookiesAndJsonResponse)(`${ks.gsUrl}/code/collab-push`, Bs.x["collab-push"].toBuffer({
                    gameNameWithVariation: ks.gameNameWithVariation,
                    lobbyName: ks.lobbyName,
                    docKey: Ps,
                    version: ts,
                    updates: Es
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
                  const ss = (0, Vs.h)(this.view.state);
                  (0, cs.postJsonWithMetricsCookiesAndJsonResponse)(`${ks.gsUrl}/code/collab-pull`, Bs.x["collab-pull"].toBuffer({
                    gameNameWithVariation: ks.gameNameWithVariation,
                    lobbyName: ks.lobbyName,
                    docKey: Ps,
                    fromVersion: ss
                  }), {
                    retries: 1
                  }).then((ss => {
                    this.destroyed || (ss.fullDoc ? bs.j.vx("codeCollabRejoin", {
                      docKey: Ps,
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
                  if (ss - this.lastCursorSent < Rs) return void(this.cursorTimeout || (this.cursorTimeout = setTimeout((() => {
                    this.cursorTimeout = null, this.sendCursor()
                  }), Rs)));
                  this.lastCursorSent = ss;
                  const Cs = this.view.state.selection.main;
                  Fs.gameBridge.send("sendCodeCollab", {
                    GE: Ss.c.Cursor,
                    aE: Ps,
                    UE: Cs.anchor,
                    yE: Cs.head
                  })
                }
                destroy() {
                  this.destroyed = !0, bs.j.unsubscribe(this.subToken), this.clearPushState(), this.cursorTimeout && clearTimeout(this.cursorTimeout)
                }
              });
            return [(0, Vs.d)({
              startVersion: ss,
              clientID: Cs
            }), Os]
          }(xC, DC, zs.docKey, zs.httpConfig, (ss => {
            var Cs;
            null === (Cs = fC.current) || void 0 === Cs || Cs.call(fC, ss)
          }), Ds));
          const ss = function(ss, Cs) {
            const ts = (0, Ss.v)(ss);
            return {
              extensions: [Ys],
              connect(ss) {
                if (Cs) {
                  const ts = Cs.map((ss => is.of({
                    playerId: ss.playerId,
                    playerName: ss.playerName,
                    colour: ss.colour,
                    anchor: ss.anchor,
                    head: ss.head,
                    lastMoved: Date.now()
                  })));
                  ts.length > 0 && ss.dispatch({
                    effects: ts
                  })
                }
                const ks = bs.j.subscribe("codeCollab", (Cs => {
                    if (Cs.docKey === ts)
                      if (Cs.type === Ss.g.RemoteCursor) ss.dispatch({
                        effects: is.of({
                          playerId: Cs.playerId,
                          playerName: Cs.playerName,
                          colour: Cs.colour,
                          anchor: Cs.anchor,
                          head: Cs.head,
                          lastMoved: Date.now()
                        })
                      });
                      else if (Cs.type === Ss.g.Presence) {
                      const ts = JSON.parse(Cs.peers),
                        ks = new Set(ts.map((ss => ss.playerId))),
                        os = ss.state.field(Ys),
                        Es = [];
                      for (const [ss] of os.cursors) ks.has(ss) || Es.push(rs.of(ss));
                      Es.length > 0 && ss.dispatch({
                        effects: Es
                      })
                    }
                  })),
                  os = setInterval((() => {
                    ss.dom.isConnected ? ss.dispatch({
                      effects: Zs.of(Date.now())
                    }) : clearInterval(os)
                  }), Ws);
                return () => {
                  bs.j.unsubscribe(ks), clearInterval(os)
                }
              }
            }
          }(zs.docKey, zs.existingCursors);
          Os.push(...ss.extensions), SC.current = ss.connect
        } else SC.current = null;
        return Os
      }), [Cs, hC, Qs, xC, DC, FC, ms, CC, tC, Ds, OC, zC]);
      if (!hC || !ds && !CC) return (0, BC.jsx)("div", {
        className: "CodeEditorContent",
        children: (0, BC.jsx)(ws.b, {})
      });
      const RC = CC ? `plugin-${CC}-${null!==tC&&void 0!==tC?tC:"index.ts"}` : ds ? `collab-${ds.clientID}` : `local-${Cs}`;
      return (0, BC.jsx)(Es.o, {
        value: CC ? null !== oC && void 0 !== oC ? oC : "" : ts,
        onChange: Os,
        extensions: KC,
        className: "CodeEditorContent",
        theme: Is ? wC : "dark",
        editable: Ds && !CC,
        basicSetup: eC,
        onCreateEditor: ss => {
          var Cs;
          HC.current = ss, MC.current = null !== (Cs = null === ds || void 0 === ds ? void 0 : ds.clientID) && void 0 !== Cs ? Cs : null, cC(ss), AC.current && AC.current(), SC.current && (AC.current = SC.current(ss))
        }
      }, RC)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);