export const id = 659;
export const ids = [659];
export const modules = {
  57027: (ss, ws, Gs) => {
    Gs.r(ws), Gs.d(ws, {
      default: () => dw
    });
    var us = Gs(57034),
      ns = Gs(57085),
      cs = Gs(57093),
      Es = Gs(67),
      Ks = Gs(81),
      bs = Gs(57107),
      os = Gs(57113),
      Zs = Gs(7039),
      Us = Gs(57121),
      Ps = Gs(2277),
      xs = Gs(57124),
      qs = Gs(57144),
      ks = Gs.n(qs),
      Qs = Gs(57101),
      Ms = Gs(57105),
      ls = Gs(1749),
      Cs = Gs(40826),
      ms = Gs(743),
      gs = Gs(3877),
      rs = Gs(39731),
      Ds = Gs(1730),
      ys = Gs(701),
      Fs = Gs(1428),
      zs = Gs(57196),
      Os = Gs(57041),
      Is = Gs(57050),
      es = Gs(2309),
      Bs = Gs(3099),
      Hs = Gs(25),
      Ts = Gs(1315);
    const hs = 1e4,
      Ss = 250,
      ts = 250;
    var Rs = Gs(57070);
    const Ws = 50,
      Vs = 100;
    const Ls = 2e3,
      ps = Os.C.define(),
      vs = Os.C.define(),
      Ys = Os.C.define();
    class as extends Is.p {
      constructor(ss, ws, Gs) {
        super(), this.colour = ss, this.playerName = ws, this.showName = Gs
      }
      toDOM() {
        const ss = document.createElement("span");
        ss.className = "cm-remote-cursor-wrapper", ss.style.borderLeftColor = this.colour;
        const ws = document.createElement("span");
        if (ws.className = "cm-remote-cursor", ws.style.borderLeftColor = this.colour, ss.appendChild(ws), this.showName) {
          const ws = document.createElement("span");
          ws.className = "cm-remote-cursor-name", ws.style.backgroundColor = this.colour, ws.textContent = this.playerName, ss.appendChild(ws)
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

    function fs(ss, ws) {
      const Gs = [],
        us = [];
      for (const [, Es] of ss) {
        const ss = ws - Es.lastMoved < Ls;
        if (Gs.push({
            pos: Es.head,
            decoration: Is.d.widget({
              widget: new as(Es.colour, Es.playerName, ss),
              side: 1
            })
          }), Es.anchor !== Es.head) {
          const ss = Math.min(Es.anchor, Es.head),
            ws = Math.max(Es.anchor, Es.head);
          us.push({
            from: ss,
            to: ws,
            decoration: Is.d.mark({
              class: "cm-remote-selection",
              attributes: {
                style: `background-color: ${Es.colour}33`
              }
            })
          })
        }
      }
      const ns = new Os.v,
        cs = [];
      for (const Es of Gs) cs.push({
        bias: 1,
        deco: Es.decoration,
        from: Es.pos,
        to: Es.pos
      });
      for (const Es of us) cs.push({
        bias: 0,
        deco: Es.decoration,
        from: Es.from,
        to: Es.to
      });
      cs.sort(((ss, ws) => ss.from - ws.from || ss.deco.startSide - ws.deco.startSide || ss.bias - ws.bias));
      for (const Es of cs) ns.add(Es.from, Es.to, Es.deco);
      return ns.finish()
    }
    const Ns = Os.G.define({
      create: () => ({
        cursors: new Map,
        zw: Is.d.none
      }),
      update(ss, ws) {
        let Gs = ss.cursors,
          us = !1;
        if (ws.docChanged) {
          const ss = new Map;
          for (const [us, ns] of Gs) ss.set(us, {
            ...ns,
            anchor: ws.changes.mapPos(ns.anchor, 1),
            head: ws.changes.mapPos(ns.head, 1)
          });
          Gs = ss, us = !0
        }
        for (const ns of ws.effects)
          if (ns.is(ps)) {
            if (!Number.isInteger(ns.value.anchor) || !Number.isInteger(ns.value.head)) {
              console.warn(`Code Editor: ignored player ${ns.value.playerId}'s cursor at ${ns.value.anchor}-${ns.value.head}`);
              continue
            }
            const cs = ws.state.doc.length,
              Es = {
                ...ns.value,
                anchor: Math.min(ns.value.anchor, cs),
                head: Math.min(ns.value.head, cs)
              };
            Gs === ss.cursors && (Gs = new Map(Gs)), Gs.set(Es.playerId, Es), us = !0
          } else ns.is(vs) ? Gs.has(ns.value) && (Gs === ss.cursors && (Gs = new Map(Gs)), Gs.delete(ns.value), us = !0) : ns.is(Ys) && (us = !0);
        return us ? {
          cursors: Gs,
          zw: fs(Gs, Date.now())
        } : ss
      },
      provide: ss => Is.g.zw.from(ss, (ss => ss.zw))
    });
    const Xs = Os.C.define(),
      As = Is.d.mark({
        class: "CodeInsertFlash"
      }),
      ds = Os.G.define({
        create: () => Is.d.none,
        update(ss, ws) {
          let Gs = ss.map(ws.changes);
          for (const us of ws.effects) us.is(Xs) && (Gs = us.value ? Is.d.set(As.range(us.value.from, us.value.to)) : Is.d.none);
          return Gs
        },
        provide: ss => Is.g.zw.from(ss)
      }),
      is = Os.G.define({
        create: () => !1,
        update: (ss, ws) => ss || void 0 !== ws.annotation(Os.L.userEvent) && !ws.annotation(Os.L.remote)
      }),
      sw = [ds, is];

    function ww(ss) {
      return ss.field(is)
    }
    const Gw = 3e4;

    function uw(ss, ws) {
      const Gs = (0, Es.useRef)(null);
      (0, Es.useEffect)((() => {
        var ss;
        (null === (ss = Gs.current) || void 0 === ss ? void 0 : ss.path) !== ws && (Gs.current = null)
      }), [ws]);
      const us = ss => {
        var us;
        const ns = Gs.current;
        if (null === ss || void 0 === ss || !ss.dom.isConnected || !ns || ns.path !== ws) return;
        Gs.current = null;
        const {
          Uo: Es
        } = ns;
        if (Es && null !== Es.text && performance.now() - Es.at < Gw) {
          const ws = function(ss, ws) {
            if (ss === ws) return null;
            const Gs = Math.min(ss.length, ws.length);
            let us = 0;
            for (; us < Gs && ss[us] === ws[us];) us++;
            let ns = 0;
            for (; ns < Gs - us && ss[ss.length - 1 - ns] === ws[ws.length - 1 - ns];) ns++;
            return {
              from: us,
              to: ss.length - ns,
              insert: ws.slice(us, ws.length - ns)
            }
          }(ss.state.doc.toString(), Es.text);
          null !== ws && ss.dispatch({
            changes: ws,
            userEvent: Es.placed ? "input" : void 0
          })
        }
        const {
          doc: Ks
        } = ss.state, bs = Ks.line(Math.min(Math.max(ns.line, 1), Ks.lines)), os = bs.from + Math.min(null !== (us = ns.column) && void 0 !== us ? us : 0, bs.length);
        ss.dispatch({
          selection: {
            anchor: os
          },
          effects: cs.b.scrollIntoView(os, {
            y: "center"
          }),
          userEvent: null !== Es && void 0 !== Es && Es.placed ? "select" : void 0
        }), !1 !== (null === Es || void 0 === Es ? void 0 : Es.focused) && ss.focus()
      };
      return (0, Ds.i)("CodeEditorGoToLine", (ws => {
        Gs.current = ws, us(ss.current)
      })), (0, Ds.i)("CodeEditorKeepEdits", (() => {
        const us = ss.current;
        if (null === us || !us.dom.isConnected || null === ws) return;
        const {
          doc: ns,
          selection: cs
        } = us.state, {
          head: Es
        } = cs.main, Ks = ns.lineAt(Es), bs = {
          text: (0, zs.l)(us.state).length > 0 ? ns.toString() : null,
          at: performance.now(),
          focused: us.hasFocus,
          placed: ww(us.state)
        };
        Gs.current = {
          path: ws,
          line: Ks.number,
          column: Es - Ks.from,
          Uo: bs
        }
      })), ss => {
        var ns;
        const cs = Gs.current;
        !1 === (null === cs || void 0 === cs || null === (ns = cs.Uo) || void 0 === ns ? void 0 : ns.focused) && cs.path === ws || ss.focus(), us(ss)
      }
    }
    var nw = Gs(4814),
      Ew = Gs(1389);

    function Jw(ss, ws) {
      const {
        t: Gs
      } = (0, Ew.B)();
      (0, Ds.i)("CodeEditorInsertText", (us => {
        let {
          text: ns,
          focus: cs
        } = us;
        const Es = ss.current,
          Ks = null !== Es && void 0 !== Es && Es.dom.isConnected ? function(ss, ws) {
            if (!ww(ss)) return null;
            const {
              from: Gs,
              to: us
            } = ss.selection.main, ns = Gs + ws.length;
            return {
              changes: {
                from: Gs,
                to: us,
                insert: ws
              },
              selection: {
                anchor: ns
              },
              effects: [Is.g.scrollIntoView(ns, {
                y: "center"
              }), Xs.of({
                from: Gs,
                to: ns
              })],
              userEvent: "input"
            }
          }(Es.state, ns) : null;
        null !== Es && null !== Ks ? (Es.dispatch(Ks), cs && Es.focus(), setTimeout((() => {
          Es.dom.isConnected && Es.dispatch({
            effects: Xs.of(null)
          })
        }), 1500)) : (0, nw.f)(ns).then((() => {
          ws({
            message: Gs("codeEditorWorld:pickCopied", {
              coords: ns
            }),
            type: "success"
          })
        }), (ss => {
          console.error("Pick could not copy the coordinates", ss), ws({
            message: Gs("codeEditorWorld:pickPlaceCursor", {
              coords: ns
            }),
            type: "warning"
          })
        }))
      }))
    }
    var Kw = Gs(57081);
    const jw = "#e45649",
      bw = "#383a42",
      ow = "#696c77",
      Zw = "#986801",
      Uw = "#e5e5e6",
      Pw = "#fafafa",
      xw = "#eaeaeb",
      qw = "#526fff",
      kw = Is.g.theme({
        "&": {
          color: bw,
          backgroundColor: Pw
        },
        ".cm-content": {
          caretColor: qw
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: qw
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: "#d7d8de"
        },
        ".cm-panels": {
          backgroundColor: "#f0f0f1",
          color: bw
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
          backgroundColor: Pw,
          color: ow,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: Uw
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#555"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: xw
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: xw,
          borderBottomColor: xw
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: Uw,
            color: bw
          }
        }
      }, {
        dark: !1
      }),
      Qw = Rs.e.define([{
        tag: Kw.g.keyword,
        color: "#a626a4"
      }, {
        tag: [Kw.g.name, Kw.g.deleted, Kw.g.character, Kw.g.propertyName, Kw.g.macroName],
        color: jw
      }, {
        tag: [Kw.g.function(Kw.g.variableName), Kw.g.labelName],
        color: "#4078f2"
      }, {
        tag: [Kw.g.color, Kw.g.constant(Kw.g.name), Kw.g.standard(Kw.g.name)],
        color: Zw
      }, {
        tag: [Kw.g.definition(Kw.g.name), Kw.g.separator],
        color: bw
      }, {
        tag: [Kw.g.typeName, Kw.g.className, Kw.g.number, Kw.g.changed, Kw.g.annotation, Kw.g.modifier, Kw.g.self, Kw.g.namespace],
        color: "#c18401"
      }, {
        tag: [Kw.g.operator, Kw.g.operatorKeyword, Kw.g.url, Kw.g.escape, Kw.g.regexp, Kw.g.link, Kw.g.special(Kw.g.string)],
        color: "#0184bc"
      }, {
        tag: [Kw.g.meta, Kw.g.comment],
        color: ow
      }, {
        tag: Kw.g.strong,
        fontWeight: "bold"
      }, {
        tag: Kw.g.emphasis,
        fontStyle: "italic"
      }, {
        tag: Kw.g.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: Kw.g.link,
        color: ow,
        textDecoration: "underline"
      }, {
        tag: Kw.g.heading,
        fontWeight: "bold",
        color: jw
      }, {
        tag: [Kw.g.atom, Kw.g.bool, Kw.g.special(Kw.g.variableName)],
        color: Zw
      }, {
        tag: [Kw.g.processingInstruction, Kw.g.string, Kw.g.inserted],
        color: "#50a14f"
      }, {
        tag: Kw.g.invalid,
        color: "#000000"
      }]),
      Mw = [kw, (0, Rs.W)(Qw)];
    var lw = Gs(40910),
      Cw = Gs(57198);
    const mw = cs.g.define(),
      gw = cs.h.define({
        create: () => !1,
        update(ss, ws) {
          for (const Gs of ws.effects) Gs.is(mw) && (ss = Gs.value);
          return ss
        }
      }),
      rw = [{
        action: "explain",
        label: "Explain this"
      }, {
        action: "fix",
        label: "Fix this"
      }, {
        action: "change",
        label: "Change this\u2026"
      }];

    function Dw(ss, ws) {
      return [gw, cs.i.fromClass(class {
        constructor(ss) {
          this.view = ss, this.onDown = ss => {
            const ws = ss.target instanceof Element && null !== ss.target.closest(".cm-tooltip");
            0 !== ss.button || ws || this.view.state.field(gw) || this.view.dispatch({
              effects: mw.of(!0)
            })
          }, this.onUp = () => {
            this.view.state.field(gw) && this.view.dispatch({
              effects: mw.of(!1)
            })
          }, ss.dom.addEventListener("mousedown", this.onDown), document.addEventListener("mouseup", this.onUp), window.addEventListener("blur", this.onUp)
        }
        destroy() {
          this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
        }
      }), cs.o.compute(["selection", gw], (Gs => function(ss, ws, Gs) {
        const us = ss.selection.main;
        return us.empty || ss.field(gw) || ss.sliceDoc(us.from, us.to).trim().length < 2 ? null : {
          pos: us.from,
          above: !0,
          create: ss => {
            const us = document.createElement("div");
            us.className = "CodeSelectionActions", us.setAttribute("role", "toolbar"), us.setAttribute("aria-label", "AI Helper: picked code");
            for (const {
                action: ns,
                label: cs
              }
              of rw) {
              if (!Gs && "explain" !== ns) continue;
              const Es = document.createElement("button");
              Es.type = "button", Es.textContent = cs, "change" !== ns && (Es.title = Cw.e, Es.dataset.asksAi = "true"), Es.addEventListener("mousedown", (ss => {
                ss.preventDefault()
              })), Es.addEventListener("click", (() => {
                const Gs = ss.state.selection.main;
                if (Gs.empty) return;
                const us = {
                  action: ns,
                  path: ws,
                  fromLine: ss.state.doc.lineAt(Gs.from).number,
                  toLine: ss.state.doc.lineAt(Gs.to > Gs.from && ss.state.doc.lineAt(Gs.to).from === Gs.to ? Gs.to - 1 : Gs.to).number,
                  text: ss.state.sliceDoc(Gs.from, Gs.to)
                };
                Hs.j.bo("WorldCodeAiSelection", us), ss.dispatch({
                  selection: {
                    anchor: Gs.to
                  }
                })
              })), us.appendChild(Es)
            }
            return {
              dom: us
            }
          }
        }
      }(Gs, ss, ws)))]
    }

    function yw(ss, ws, Gs) {
      const us = Gs || "\n",
        ns = ss.getSourceFile(ws);
      (null === ns || void 0 === ns ? void 0 : ns.text) !== us && (ns && ss.deleteFile(ws), ss.createFile(ws, us))
    }
    const Fw = new WeakMap;

    function zw(ss, ws) {
      let Gs;
      const us = new Map;
      return ns => {
        var cs, Es, Ks;
        null === (cs = Gs) || void 0 === cs || cs.disconnect(), Gs = new Iw;
        const bs = Gs.whenVisible,
          os = ss.languageService.getCompletionsAtPosition(ws, ns.pos, {}),
          Zs = ss.getSourceFile(ws);
        if (!os) return {
          from: ns.pos,
          options: []
        };
        let Us = null !== (Es = null === (Ks = os.optionalReplacementSpan) || void 0 === Ks ? void 0 : Ks.start) && void 0 !== Es ? Es : ns.pos;
        if (!os.optionalReplacementSpan) {
          const ss = ns.state.doc.sliceString(0, ns.pos);
          for (; Us > 0 && /[\w$]/.test(ss[Us - 1]);) Us--
        }
        const Ps = os.entries.filter((ss => ss.kind !== ks().ScriptElementKind.warning));
        return {
          from: Us,
          options: Ps.map((Gs => {
            var cs, Es, Ks, os;
            const Ps = null !== (cs = null === (Es = Gs.replacementSpan) || void 0 === Es ? void 0 : Es.start) && void 0 !== cs ? cs : Us,
              xs = Gs.replacementSpan ? Gs.replacementSpan.start + Gs.replacementSpan.length : ns.pos,
              qs = null !== (Ks = Gs.insertText) && void 0 !== Ks ? Ks : Gs.name;
            let Qs;
            const Ms = () => (Qs || ss.getSourceFile(ws) !== Zs || (Qs = ss.languageService.getCompletionEntryDetails(ws, ns.pos, Gs.name, {}, Gs.source, {}, Gs.data)), Qs),
              ls = {
                label: Gs.name,
                info: () => {
                  var ss;
                  const ws = ks().displayPartsToString(null === (ss = Ms()) || void 0 === ss ? void 0 : ss.documentation);
                  return ws ? document.createTextNode(ws) : null
                },
                apply: ss => {
                  ss.dispatch({
                    changes: {
                      from: Ps,
                      to: xs,
                      insert: qs
                    },
                    selection: {
                      anchor: Ps + qs.length
                    }
                  })
                }
              };
            return Fw.set(ls, {
              details: Ms,
              whenVisible: bs,
              knownType: us,
              typeKey: `${Gs.name}\0${null!==(os=Gs.source)&&void 0!==os?os:""}`
            }), ls
          }))
        }
      }
    }
    const Ow = {
      position: 80,
      render(ss) {
        const ws = Fw.get(ss);
        if (!ws) return null;
        const Gs = document.createElement("span");
        return Gs.className = "cm-completionDetail", Gs.textContent = ws.knownType.get(ws.typeKey) || "\xa0", ws.whenVisible(Gs, (() => {
          const ss = ws.details();
          if (ss) {
            const us = ks().displayPartsToString(ss.displayParts);
            ws.knownType.set(ws.typeKey, us), Gs.textContent = us || "\xa0"
          }
        })), Gs
      }
    };
    class Iw {
      constructor() {
        this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((ss => {
          for (const us of ss) {
            var ws, Gs;
            if (us.isIntersecting) null === (ws = this.observer) || void 0 === ws || ws.unobserve(us.target), null === (Gs = this.callbacks.get(us.target)) || void 0 === Gs || Gs()
          }
        })), this.whenVisible = (ss, ws) => {
          this.observer ? (this.callbacks.set(ss, ws), this.observer.observe(ss)) : ws()
        }
      }
      disconnect() {
        var ss;
        null === (ss = this.observer) || void 0 === ss || ss.disconnect()
      }
    }
    var ew = Gs(1481);
    const Bw = new Set(["(", "{", "[", "<"]),
      Hw = new Set([")", "}", "]", ">"]),
      Tw = {
        text: "var(--codeTooltipText, white)",
        parameterName: "var(--codeTooltipParameterName, orange)",
        parameter: "var(--codeTooltipParameter, cyan)",
        suffix: "var(--codeTooltipSuffix, pink)",
        docs: "var(--codeTooltipDocs, gray)"
      };

    function hw(ss) {
      let ws = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;

      function Gs(ss, ws) {
        let Gs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        const us = [];
        for (const ns of ss) {
          let ss;
          ss = "punctuation" === ns.kind ? Tw.text : "parameterName" === ns.kind ? Tw.parameterName : ws, us.push({
            str: ns.text,
            style: {
              color: ss,
              opacity: Gs ? .5 : void 0
            }
          })
        }
        return us
      }
      const us = [];
      if (us.push(...Gs(ss.prefixDisplayParts, Tw.text)), ss.parameters.length > 0) {
        us.push("\n");
        for (let ns = 0; ns < ss.parameters.length; ns++) {
          const cs = ss.parameters[ns];
          us.push("\t"), us.push(...Gs(cs.displayParts, Tw.parameter, null !== ws && ns !== ws)), us.push("\n")
        }
      }
      return us.push(...Gs(ss.suffixDisplayParts, Tw.suffix)), ss.documentation && (us.push("\n\n"), us.push(...Gs(ss.documentation, Tw.docs))), us
    }
    var Sw = function(ss) {
      return ss[ss.VariableDefinedElsewhere = 2304] = "VariableDefinedElsewhere", ss[ss.DuplicateIdentifier = 2300] = "DuplicateIdentifier", ss
    }(Sw || {});
    const tw = new Set([Sw.DuplicateIdentifier]),
      Rw = new Set([Sw.VariableDefinedElsewhere]),
      Ww = new Set([]),
      Vw = "/index.js";

    function Lw(ss) {
      return "/" + ss
    }

    function pw(ss) {
      return !!ss && ((0, gs.n)(ss) || (0, gs.m)(ss))
    }

    function vw(ss, ws, Gs) {
      return () => {
        let us = [...ws.languageService.getSemanticDiagnostics(Gs), ...ws.languageService.getSyntacticDiagnostics(Gs)];
        return us = us.filter((ss => !(0, ys.H)(ss.start) && !(0, ys.H)(ss.length) && !tw.has(ss.code))), ss || (us = us.filter((ss => !Rw.has(ss.code)))), us.map((ss => ({
          from: ss.start,
          to: ss.start + ss.length,
          message: "string" === typeof ss.messageText ? ss.messageText : ss.messageText.messageText,
          severity: Ww.has(ss.code) ? "warning" : "error"
        })))
      }
    }

    function Yw(ss) {
      return ws => {
        const Gs = document.createElement("div");
        Gs.className = "CodeEditorTooltip";
        let us = !1;
        return queueMicrotask((() => {
          us || (Ks.render((0, ew.jsx)(Ps.b, {
            text: ss
          }), Gs), ws.requestMeasure())
        })), {
          dom: Gs,
          destroy() {
            us = !0, queueMicrotask((() => {
              Ks.unmountComponentAtNode(Gs)
            }))
          }
        }
      }
    }

    function aw(ss, ws, Gs) {
      return us => {
        var ns;
        if (!ws) return [];
        const cs = null === (ns = us.selection.Sq[0]) || void 0 === ns ? void 0 : ns.head;
        if (void 0 === cs) return [];
        const Es = ss.languageService.getSignatureHelpItems(Gs, cs, {});
        if (!Es || !Es.items.length) return [];
        const Ks = Es.applicableSpan.start - Es.items[0].prefixDisplayParts.map((ss => ss.text)).join("").length,
          bs = Es.applicableSpan.start,
          os = us.doc.lineAt(cs),
          Zs = os.from,
          Us = Math.min(os.to, cs);
        let Ps, xs;
        return Ks < Zs ? (Ps = Zs, xs = Us) : (Ps = Ks, xs = bs), [{
          pos: Ps,
          end: xs,
          above: !1,
          create: Yw(hw(Es.items[0], Es.argumentIndex))
        }]
      }
    }

    function fw(ss, ws) {
      return (Gs, us, ns) => {
        const cs = ss.languageService.getQuickInfoAtPosition(ws, us);
        if (!cs) return [];
        const Es = cs.textSpan.start,
          Ks = cs.textSpan.start + cs.textSpan.length;
        if (us < Es || us >= Ks) return [];
        if (cs.kind === ks().ScriptElementKind.memberFunctionElement || cs.kind === ks().ScriptElementKind.variableElement && "declare" === cs.kindModifiers) {
          const ss = cs.displayParts.findIndex((ss => "space" === ss.kind)); - 1 !== ss && (cs.displayParts = cs.displayParts.slice(ss));
          const ws = {
              prefixDisplayParts: [],
              parameters: [],
              suffixDisplayParts: [],
              documentation: []
            },
            Gs = cs.displayParts.findIndex((ss => "punctuation" === ss.kind && "(" === ss.text)); - 1 !== Gs && (ws.prefixDisplayParts = cs.displayParts.slice(0, Gs + 1), cs.displayParts = cs.displayParts.slice(Gs + 1));
          const us = cs.displayParts.findLastIndex((ss => "punctuation" === ss.kind && ")" === ss.text)); - 1 !== us && (ws.suffixDisplayParts = cs.displayParts.slice(us), cs.displayParts = cs.displayParts.slice(0, us));
          let ns = 0,
            bs = [];
          for (const Es of cs.displayParts)
            if (Bw.has(Es.text) ? ns++ : Hw.has(Es.text) && ns--, "lineBreak" !== Es.kind) {
              if ("space" === Es.kind) {
                if (0 === bs.length) continue;
                bs.push({
                  kind: "space",
                  text: " "
                })
              } else bs.push(Es);
              0 === ns && "," === Es.text && (ws.parameters.push({
                displayParts: bs
              }), bs = [])
            } return bs.length > 0 && ws.parameters.push({
            displayParts: bs
          }), ws.documentation = cs.documentation, [{
            pos: Es,
            end: Ks,
            above: !0,
            create: Yw(hw(ws))
          }]
        }
        const bs = [];
        for (const ss of cs.displayParts) bs.push({
          str: ss.text,
          style: {
            color: Tw.text
          }
        });
        if (cs.documentation) {
          bs.push("\n\n");
          for (const ss of cs.documentation) bs.push({
            str: ss.text,
            style: {
              color: Tw.docs
            }
          })
        }
        return [{
          pos: Es,
          end: Ks,
          above: !0,
          create: Yw(bs)
        }]
      }
    }
    const Nw = {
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
      semicolons: ks().SemicolonPreference.Insert
    };
    const Xw = cs.g.define(),
      Aw = {
        lineNumbers: !0,
        tabSize: 4
      };

    function dw(ss) {
      let {
        isLobbyCode: ws,
        code: Gs,
        onChange: Ks,
        canEditCode: Ps,
        setTemporaryMessage: qs,
        close: ys,
        showTooltips: as,
        lightMode: fs,
        collabState: Xs,
        onRemoteDocChange: As,
        files: ds,
        activePath: is,
        pluginName: ww,
        pluginFile: Gw,
        pluginSource: nw,
        setActiveDocReplacer: Ew,
        showAiHints: Kw,
        canAiChangeCode: jw = Ps
      } = ss;
      const [bw, ow] = (0, Es.useState)(null), Zw = null === Xs || void 0 === Xs ? void 0 : Xs.version, Uw = null === Xs || void 0 === Xs ? void 0 : Xs.clientID, Pw = (0, Es.useRef)({
        isLobbyCode: ws,
        files: ds,
        code: Gs,
        activePath: is
      }), xw = (0, Es.useRef)(As);
      xw.current = As;
      const qw = (0, Es.useRef)(null),
        kw = (0, Es.useRef)(Xs);
      kw.current = Xs;
      const Qw = (0, Es.useRef)(null),
        Cw = (0, Es.useRef)(null),
        mw = (0, Es.useRef)(null),
        gw = (0, Es.useRef)(ys);
      gw.current = ys;
      const rw = (0, Es.useRef)(Gs);
      rw.current = Gs;
      const Fw = (0, Es.useRef)(nw);
      Fw.current = nw;
      const Iw = function(ss, ws, Gs, us) {
        return Gs ? `/plugin-preview/${Gs}/${null!==us&&void 0!==us?us:"index.ts"}` : ss ? Lw(null !== ws && void 0 !== ws ? ws : ms.i) : Vw
      }(ws, is, ww, Gw);
      (0, Es.useEffect)((() => {
        !async function() {
          const {
            isLobbyCode: ss,
            files: ws,
            code: Gs,
            activePath: us
          } = Pw.current, ns = {
            allowJs: !0,
            checkJs: !1,
            noLib: !0,
            strict: !1,
            module: ks().ModuleKind.ESNext,
            moduleResolution: ks().ModuleResolutionKind.Bundler,
            target: ks().ScriptTarget.ES2015,
            paths: {
              "@bloxd": ["/node_modules/@bloxd/index.d.ts"],
              ...Object.fromEntries(Object.values(Cs.e).map((ss => [ss.specifier, [ss.typesVfsPath]])))
            }
          }, cs = new Map, Es = [];
          if (ss) {
            const ss = null !== ws && void 0 !== ws ? ws : {
              [ms.i]: Gs || "\n"
            };
            for (const [ws, Gs] of Object.entries(ss)) {
              const ss = Lw(ws);
              cs.set(ss, Gs || "\n"), Es.push(ss)
            }
            const ns = Lw(null !== us && void 0 !== us ? us : ms.i);
            cs.has(ns) ? cs.set(ns, Gs || "\n") : (cs.set(ns, Gs || "\n"), Es.push(ns)), cs.set("/node_modules/@bloxd/index.d.ts", Zs.default), Es.push("/node_modules/@bloxd/index.d.ts");
            for (const ws of Object.values(Cs.e)) {
              cs.set(ws.typesVfsPath, ws.types), Es.push(ws.typesVfsPath);
              for (const [ss, Gs] of Object.entries(ws.files)) {
                const us = `/plugin-preview/${ws.name}/${ss}`;
                cs.set(us, Gs || "\n"), Es.push(us)
              }
            }
          } else cs.set(Vw, Gs || "\n"), Es.push(Vw);
          cs.set("/globals.d.ts", ss ? os.d : bs.c), cs.set("/lib.d.ts", Us.b), Es.push("/globals.d.ts", "/lib.d.ts");
          const Ks = xs.b(cs),
            Ps = xs.e(Ks, Es, ks(), ns);
          ow({
            Bo: Ps,
            fsMap: cs
          })
        }()
      }), []), (0, Es.useEffect)((() => {
        var ss, us;
        if (!bw || !ws) return;
        const {
          Bo: ns,
          fsMap: cs
        } = bw;
        if (function(ss, ws, Gs) {
            const us = new Set;
            for (const [ns, cs] of Object.entries(Gs)) {
              const Gs = Lw(ns);
              us.add(Gs);
              const Es = cs || "\n";
              ws.get(Gs) !== Es && (ws.set(Gs, Es), yw(ss, Gs, Es))
            }
            for (const ns of [...ws.keys()]) "/globals.d.ts" === ns || "/lib.d.ts" === ns || ns.startsWith("/node_modules/") || ns.startsWith("/plugin-preview/") || us.has(ns) || (ws.delete(ns), ss.getSourceFile(ns) && ss.deleteFile(ns))
          }(ns, cs, null !== ds && void 0 !== ds ? ds : {
            [ms.i]: Gs || "\n"
          }), ww) return void yw(ns, Iw, nw || "\n");
        const Es = null !== (ss = null === (us = qw.current) || void 0 === us ? void 0 : us.state.doc.toString()) && void 0 !== ss ? ss : Gs;
        yw(ns, Iw, Es || "\n")
      }), [ds, is, bw, ww, nw, Iw, Gs, ws]), (0, Es.useEffect)((() => {
        if (!bw) return;
        const {
          Bo: ss
        } = bw;
        yw(ss, Iw, (ww ? nw : Gs) || "\n")
      }), [Gs, ww, nw, Iw, bw]), (0, Es.useEffect)((() => () => {
        Cw.current && (Cw.current(), Cw.current = null)
      }), []), (0, Es.useEffect)((() => (Ew(((ss, ws) => {
        if (ww) return !1;
        const Gs = qw.current,
          us = kw.current,
          ns = us ? (0, gs.w)(us.docKey) : null;
        if (!Gs || !us || Qw.current !== us.clientID || ss !== ns) return !1;
        const cs = Gs.state.doc.toString();
        return cs !== ws && Gs.dispatch({
          changes: {
            from: 0,
            to: cs.length,
            insert: ws
          }
        }), !0
      })), () => {
        qw.current = null, Qw.current = null, Ew(null)
      })), [Ew, ww]);
      const Bw = ws ? ww ? null : null !== is && void 0 !== is ? is : ms.i : lw.c,
        Hw = uw(qw, Bw);
      Jw(qw, qs), (0, Ds.i)("FormatCode", (() => {
        if (!bw || !qw.current || ww) return;
        const {
          Bo: ss,
          fsMap: Gs
        } = bw, us = ss.getSourceFile(Iw).getFullText();
        let ns = 0;
        if (ws && ds)
          for (const [ws, Ks] of Object.entries(ds)) ws !== (null !== is && void 0 !== is ? is : ms.i) && (ns += Ks.length);
        const cs = function(ss, ws, Gs, us, ns) {
          const cs = ss.languageService.getFormattingEditsForDocument(us, Nw);
          if (!cs.length) return Fs.b.error("Code is already formatted.");
          cs.sort(((ss, ws) => ws.span.start - ss.span.start));
          let Es = ss.getSourceFile(us).getFullText();
          for (const Ks of cs) Es = Es.slice(0, Ks.span.start) + Ks.rj + Es.slice(Ks.span.start + Ks.span.length);
          return Es !== (Gs ? (0, rs.h)(Es, ns) : (0, rs.g)(Es)) ? Fs.b.error("Formatting the code will go beyond the character limit.") : Fs.b.value(Es)
        }(ss, 0, ws, Iw, ns);
        if (cs.isError()) return void qs({
          message: cs.asError().message,
          type: "warning"
        });
        const Es = cs.getValue();
        Es && (qw.current.dispatch({
          changes: {
            from: 0,
            to: us.length,
            insert: Es
          },
          selection: {
            anchor: Es.length
          }
        }), yw(ss, Iw, Es), Ks(Es))
      }));
      const Tw = (0, Es.useMemo)((() => {
        if (!bw) return [];
        const {
          Bo: ss,
          fsMap: Gs
        } = bw;
        ! function(ss, ws, Gs, us) {
          if (ss.getSourceFile(Gs)) return;
          const ns = us || "\n";
          ws.set(Gs, ns), ss.createFile(Gs, ns)
        }(ss, Gs, Iw, (ww ? Fw.current : rw.current) || "\n");
        const Es = ws && pw(ww ? null !== Gw && void 0 !== Gw ? Gw : "index.ts" : is),
          Ks = [(0, ns.b)({
            jsx: !1,
            typescript: Es
          }), cs.d.highest(cs.b.domEventHandlers({
            keydown: ss => "Escape" === ss.key ? (gw.current(), ss.stopPropagation(), !0) : (ss.stopPropagation(), !1)
          })), (0, us.c)({
            override: [zw(ss, Iw)],
            addToOptions: [Ow]
          }), Is.o.fromClass(class {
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
                (0, Rs._)(this.view.state, ss) || (0, Rs.H)(this.view, ss, Ws) || this.scheduleParse()
              }), Vs))
            }
          }), ...sw, cs.b.lineWrapping, cs.h.define({
            create: aw(ss, as, Iw),
            update(ws, Gs) {
              const us = Gs.effects.some((ss => ss.is(Xw)));
              return Gs.docChanged || Gs.selection || us ? (yw(ss, Iw, Gs.state.doc.toString()), aw(ss, as, Iw)(Gs.state)) : ws
            },
            provide: ss => cs.o.computeN([ss], (ws => ws.field(ss)))
          }), (0, cs.n)(fw(ss, Iw)), (0, Ms.f)(vw(ws, ss, Iw)), cs.i.fromClass(class {
            constructor(ss) {
              this.view = ss, this.searchPanel = null
            }
            update(ss) {
              const ws = ss.view.dom.querySelector(".cm-search");
              if (ws !== this.searchPanel) {
                if (this.searchPanel = ws, !this.searchPanel) return;
                this.searchPanel.addEventListener("keydown", (ss => {
                  "Escape" === ss.key && (0, Qs.d)(this.view), ss.stopPropagation()
                }))
              }
            }
          })];
        Kw && !ww && Ks.push(Dw(ws ? null !== is && void 0 !== is ? is : ms.i : lw.c, jw));
        const bs = kw.current;
        if (bs && !ww) {
          Ks.push(... function(ss, ws, Gs, us, ns) {
            let cs = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
            const Es = (0, gs.w)(Gs),
              Ks = Is.o.fromClass(class {
                constructor(ss) {
                  this.view = ss, this.pushing = !1, this.pushTimeout = null, this.pushDelayTimeout = null, this.cursorTimeout = null, this.lastPushTime = 0, this.pulling = !1, this.pullPending = !1, this.lastCursorSent = 0, this.destroyed = !1, this.subToken = void 0, this.subToken = Hs.j.subscribe("codeCollab", (ss => {
                    ss.docKey === Es && ss.type === gs.d.Updates && (ss.updates ? this.applyUpdates(ss.updates) : this.pull())
                  })), this.pull()
                }
                applyUpdates(ss) {
                  const ws = JSON.parse(ss).map((ss => ({
                    clientID: ss.clientID,
                    changes: Os.ChangeSet.fromJSON(ss.changes)
                  })));
                  ws.length > 0 && (this.view.dispatch((0, zs.i)(this.view.state, ws)), ns && ns(this.view.state.doc.toString())), this.clearPushState(), this.push()
                }
                clearPushState() {
                  this.pushing = !1, this.pushTimeout && (clearTimeout(this.pushTimeout), this.pushTimeout = null), this.pushDelayTimeout && (clearTimeout(this.pushDelayTimeout), this.pushDelayTimeout = null)
                }
                update(ss) {
                  cs && (ss.docChanged && this.push(), this.sendCursor())
                }
                push() {
                  const ss = (0, zs.l)(this.view.state);
                  if (this.pushing || !ss.length) return;
                  const ws = Date.now() - this.lastPushTime;
                  if (ws < ts) return void(this.pushDelayTimeout || (this.pushDelayTimeout = setTimeout((() => {
                    this.pushDelayTimeout = null, this.push()
                  }), ts - ws)));
                  this.pushing = !0, this.lastPushTime = Date.now(), this.pushTimeout = setTimeout((() => {
                    this.clearPushState(), this.push()
                  }), hs);
                  const Gs = (0, zs.e)(this.view.state),
                    ns = ss.map((ss => ({
                      clientID: ss.clientID,
                      changes: ss.changes.toJSON()
                    }))),
                    cs = JSON.stringify(ns);
                  cs.length <= gs.f ? es.gameBridge.send("sendCodeCollab", {
                    jn: gs.c.Push,
                    bn: Es,
                    Zn: Gs,
                    xn: cs
                  }) : (0, Ts.postJsonWithMetricsCookiesAndJsonResponse)(`${us.gsUrl}/code/collab-push`, Bs.q["collab-push"].toBuffer({
                    gameNameWithVariation: us.gameNameWithVariation,
                    lobbyName: us.lobbyName,
                    docKey: Es,
                    version: Gs,
                    updates: cs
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
                  const ss = (0, zs.e)(this.view.state);
                  (0, Ts.postJsonWithMetricsCookiesAndJsonResponse)(`${us.gsUrl}/code/collab-pull`, Bs.q["collab-pull"].toBuffer({
                    gameNameWithVariation: us.gameNameWithVariation,
                    lobbyName: us.lobbyName,
                    docKey: Es,
                    fromVersion: ss
                  }), {
                    retries: 1
                  }).then((ss => {
                    this.destroyed || (ss.fullDoc ? Hs.j.bo("codeCollabRejoin", {
                      docKey: Es,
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
                  if (ss - this.lastCursorSent < Ss) return void(this.cursorTimeout || (this.cursorTimeout = setTimeout((() => {
                    this.cursorTimeout = null, this.sendCursor()
                  }), Ss)));
                  this.lastCursorSent = ss;
                  const ws = this.view.state.selection.main;
                  es.gameBridge.send("sendCodeCollab", {
                    jn: gs.c.Cursor,
                    bn: Es,
                    Mn: ws.anchor,
                    Cn: ws.head
                  })
                }
                destroy() {
                  this.destroyed = !0, Hs.j.unsubscribe(this.subToken), this.clearPushState(), this.cursorTimeout && clearTimeout(this.cursorTimeout)
                }
              });
            return [(0, zs.c)({
              startVersion: ss,
              clientID: ws
            }), Ks]
          }(Zw, Uw, bs.docKey, bs.httpConfig, (ss => {
            var ws;
            null === (ws = xw.current) || void 0 === ws || ws.call(xw, ss)
          }), Ps));
          const ss = function(ss, ws) {
            const Gs = (0, gs.w)(ss);
            return {
              extensions: [Ns],
              connect(ss) {
                if (ws) {
                  const Gs = ws.map((ss => ps.of({
                    playerId: ss.playerId,
                    playerName: ss.playerName,
                    colour: ss.colour,
                    anchor: ss.anchor,
                    head: ss.head,
                    lastMoved: Date.now()
                  })));
                  Gs.length > 0 && ss.dispatch({
                    effects: Gs
                  })
                }
                const us = Hs.j.subscribe("codeCollab", (ws => {
                    if (ws.docKey === Gs)
                      if (ws.type === gs.d.RemoteCursor) ss.dispatch({
                        effects: ps.of({
                          playerId: ws.playerId,
                          playerName: ws.playerName,
                          colour: ws.colour,
                          anchor: ws.anchor,
                          head: ws.head,
                          lastMoved: Date.now()
                        })
                      });
                      else if (ws.type === gs.d.Presence) {
                      const Gs = JSON.parse(ws.peers),
                        us = new Set(Gs.map((ss => ss.playerId))),
                        ns = ss.state.field(Ns),
                        cs = [];
                      for (const [ss] of ns.cursors) us.has(ss) || cs.push(vs.of(ss));
                      cs.length > 0 && ss.dispatch({
                        effects: cs
                      })
                    }
                  })),
                  ns = setInterval((() => {
                    ss.dom.isConnected ? ss.dispatch({
                      effects: Ys.of(Date.now())
                    }) : clearInterval(ns)
                  }), Ls);
                return () => {
                  Hs.j.unsubscribe(us), clearInterval(ns)
                }
              }
            }
          }(bs.docKey, bs.existingCursors);
          Ks.push(...ss.extensions), mw.current = ss.connect
        } else mw.current = null;
        return Ks
      }), [ws, bw, as, Zw, Uw, Iw, is, ww, Gw, Ps, Kw, jw]);
      if (!bw || !Xs && !ww) return (0, ew.jsx)("div", {
        className: "CodeEditorContent",
        children: (0, ew.jsx)(ls.d, {})
      });
      const hw = ww ? `plugin-${ww}-${null!==Gw&&void 0!==Gw?Gw:"index.ts"}` : Xs ? `collab-${Xs.clientID}` : `local-${ws}`;
      return (0, ew.jsx)(cs.k, {
        value: ww ? null !== nw && void 0 !== nw ? nw : "" : Gs,
        onChange: Ks,
        extensions: Tw,
        className: "CodeEditorContent",
        theme: fs ? Mw : "dark",
        editable: Ps && !ww,
        basicSetup: Aw,
        onCreateEditor: ss => {
          var ws;
          qw.current = ss, Qw.current = null !== (ws = null === Xs || void 0 === Xs ? void 0 : Xs.clientID) && void 0 !== ws ? ws : null, Hw(ss), Cw.current && Cw.current(), mw.current && (Cw.current = mw.current(ss))
        }
      }, hw)
    }
  }
};
Object.freeze(modules);
for (const ss in modules) Object.freeze(modules[ss]);